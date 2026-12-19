import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import {
  getAuth,
  GoogleAuthProvider
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  query,
  where,
  limit,
  runTransaction,
  increment,
  serverTimestamp
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write'
});

let firebaseReadyPromise = null;
let cached = null;

const sanitizeId = (raw, fallback = 'item', maxLen = 80) => {
  const cleaned = String(raw || '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, maxLen);
  return cleaned || fallback;
};

const clampStr = (raw, maxLen, fallback = '') => {
  const s = String(raw ?? '').trim().slice(0, maxLen);
  return s || fallback;
};

export function handleFirestoreError(error, operationType, path, authInstance = cached?.auth) {
  const user = authInstance?.currentUser;
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: user?.uid ?? null,
      email: user?.email ?? null,
      emailVerified: user?.emailVerified ?? null,
      isAnonymous: user?.isAnonymous ?? null,
      tenantId: user?.tenantId ?? null,
      providerInfo:
        user?.providerData?.map((p) => ({
          providerId: p.providerId ?? null,
          email: p.email ?? null
        })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection(db) {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

export async function initFirebase() {
  if (cached) return cached;
  if (firebaseReadyPromise) return firebaseReadyPromise;

  firebaseReadyPromise = (async () => {
    const res = await fetch('firebase-applet-config.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error('Unable to load firebase-applet-config.json');
    const config = await res.json();
    const app = getApps().length ? getApp() : initializeApp(config);
    // CRITICAL: Always pass firestoreDatabaseId explicitly
    const db = getFirestore(app, config.firestoreDatabaseId);
    const auth = getAuth(app);
    const googleProvider = new GoogleAuthProvider();
    googleProvider.setCustomParameters({ prompt: 'select_account' });
    cached = { app, db, auth, googleProvider, config };
    if (typeof window !== 'undefined') {
      testConnection(db);
    }
    return cached;
  })();

  try {
    return await firebaseReadyPromise;
  } catch (err) {
    firebaseReadyPromise = null;
    throw err;
  }
}

export async function fetchProjectLikeCounts(projectId) {
  const safeProjectId = sanitizeId(projectId, '', 80);
  if (!safeProjectId) return {};
  const { db } = await initFirebase();
  const path = 'creativeLikes';
  try {
    const q = query(
      collection(db, path),
      where('projectId', '==', safeProjectId),
      limit(100)
    );
    const snap = await getDocs(q);
    const map = {};
    snap.forEach((docSnap) => {
      const data = docSnap.data();
      if (typeof data.fileIndex === 'number' && typeof data.count === 'number') {
        map[data.fileIndex] = Math.max(0, Math.floor(data.count));
      }
    });
    return map;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function recordCreativeLike({ projectId, fileIndex, label, delta }) {
  const safeProjectId = sanitizeId(projectId, '', 80);
  const idx = Number.isInteger(fileIndex) && fileIndex >= 0 && fileIndex <= 500 ? fileIndex : -1;
  if (!safeProjectId || idx < 0 || (delta !== 1 && delta !== -1)) return null;

  const safeLabel = clampStr(label, 160, 'Project file');
  const likeId = `${safeProjectId}__${idx}`;
  const { db } = await initFirebase();
  const likeRef = doc(db, 'creativeLikes', likeId);
  const statsRef = doc(db, 'stats', 'overview');

  try {
    return await runTransaction(db, async (tx) => {
      const [likeSnap, statsSnap] = await Promise.all([tx.get(likeRef), tx.get(statsRef)]);
      let nextCount = 0;

      if (!likeSnap.exists()) {
        if (delta === 1) {
          nextCount = 1;
          tx.set(likeRef, {
            projectId: safeProjectId,
            fileIndex: idx,
            label: safeLabel,
            count: 1,
            updatedAt: serverTimestamp()
          });
        }
      } else {
        const cur = Math.max(0, Math.floor(Number(likeSnap.data().count) || 0));
        if (delta === 1) {
          nextCount = cur + 1;
          tx.update(likeRef, {
            count: nextCount,
            label: safeLabel,
            updatedAt: serverTimestamp()
          });
        } else if (cur > 0) {
          nextCount = cur - 1;
          tx.update(likeRef, {
            count: nextCount,
            label: safeLabel,
            updatedAt: serverTimestamp()
          });
        } else {
          nextCount = 0;
        }
      }

      if (!statsSnap.exists()) {
        tx.set(statsRef, {
          totalLikes: delta === 1 ? 1 : 0,
          totalChatSessions: 0,
          totalChatMessages: 0,
          updatedAt: serverTimestamp()
        });
      } else {
        const curTotal = Math.max(0, Math.floor(Number(statsSnap.data().totalLikes) || 0));
        const nextTotal = delta === 1 ? curTotal + 1 : Math.max(0, curTotal - 1);
        if (nextTotal !== curTotal) {
          tx.update(statsRef, {
            totalLikes: nextTotal,
            updatedAt: serverTimestamp()
          });
        }
      }

      return nextCount;
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `creativeLikes/${likeId}`);
  }
}

// Track per-session create state & serialize writes so visitors never need `get` on /cloneChats
const cloneSessionStates = new Map();

export async function recordCloneMessage({ sessionId, prompt, stageId, source, isFirstMessage }) {
  const safeSessionId = sanitizeId(sessionId, '', 80);
  if (safeSessionId.length < 8) return;

  const cleanPrompt = clampStr(prompt, 300, 'Prompt');
  const cleanStageId = String(stageId || '')
    .replace(/[^a-zA-Z0-9_-]/g, '')
    .slice(0, 64);
  const safeSource = source === 'live' ? 'live' : 'fallback';
  const deviceType =
    typeof window !== 'undefined' && window.innerWidth <= 768 ? 'mobile' : 'desktop';

  let state = cloneSessionStates.get(safeSessionId);
  if (!state) {
    state = { created: false, sent: 0, queue: Promise.resolve() };
    cloneSessionStates.set(safeSessionId, state);
  }

  const runWrite = async () => {
    const { db } = await initFirebase();
    const chatRef = doc(db, 'cloneChats', safeSessionId);
    const statsRef = doc(db, 'stats', 'overview');
    const createNow = !state.created;

    try {
      await runTransaction(db, async (tx) => {
        // Only read stats/overview (publicly readable). Never tx.get(chatRef),
        // because /cloneChats is write-only for visitors and admin-read only.
        const statsSnap = await tx.get(statsRef);

        if (createNow) {
          tx.set(chatRef, {
            sessionId: safeSessionId,
            messageCount: 1,
            firstPrompt: cleanPrompt,
            lastPrompt: cleanPrompt,
            lastStageId: cleanStageId,
            deviceType,
            source: safeSource,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp()
          });
        } else if (state.sent < 200) {
          tx.update(chatRef, {
            messageCount: increment(1),
            lastPrompt: cleanPrompt,
            lastStageId: cleanStageId,
            source: safeSource,
            updatedAt: serverTimestamp()
          });
        }

        if (!statsSnap.exists()) {
          tx.set(statsRef, {
            totalLikes: 0,
            totalChatSessions: 1,
            totalChatMessages: 1,
            updatedAt: serverTimestamp()
          });
        } else {
          const sd = statsSnap.data();
          const curSessions = Math.max(0, Math.floor(Number(sd.totalChatSessions) || 0));
          const curMessages = Math.max(0, Math.floor(Number(sd.totalChatMessages) || 0));
          if (createNow || isFirstMessage) {
            tx.update(statsRef, {
              totalChatSessions: curSessions + 1,
              totalChatMessages: curMessages + 1,
              updatedAt: serverTimestamp()
            });
          } else {
            tx.update(statsRef, {
              totalChatMessages: curMessages + 1,
              updatedAt: serverTimestamp()
            });
          }
        }
      });

      state.created = true;
      state.sent += 1;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `cloneChats/${safeSessionId}`);
    }
  };

  // Serialize writes per session so message 2 never updates before message 1 creates the doc
  const next = state.queue.then(runWrite, runWrite);
  state.queue = next.catch(() => {});
  return next;
}

export async function fetchOverviewStats() {
  const { db } = await initFirebase();
  const path = 'stats/overview';
  try {
    const snap = await getDoc(doc(db, 'stats', 'overview'));
    if (!snap.exists()) {
      return { totalLikes: 0, totalChatSessions: 0, totalChatMessages: 0 };
    }
    const d = snap.data();
    return {
      totalLikes: Math.max(0, Math.floor(Number(d.totalLikes) || 0)),
      totalChatSessions: Math.max(0, Math.floor(Number(d.totalChatSessions) || 0)),
      totalChatMessages: Math.max(0, Math.floor(Number(d.totalChatMessages) || 0)),
      updatedAt: d.updatedAt || null
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

// Expose a clean global bridge for classic scripts (script.js / clone.js)
window.FJTelemetry = {
  initFirebase,
  fetchProjectLikeCounts,
  recordCreativeLike,
  recordCloneMessage,
  fetchOverviewStats,
  OperationType,
  handleFirestoreError
};

// Warm up Firestore connection validation once DOM loads
initFirebase().catch(() => {});
