import {
  onAuthStateChanged,
  signInWithPopup,
  signOut
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import {
  collection,
  doc,
  getDocs,
  deleteDoc,
  updateDoc,
  writeBatch,
  serverTimestamp,
  query,
  orderBy,
  limit
} from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';
import {
  initFirebase,
  fetchOverviewStats,
  handleFirestoreError,
  OperationType
} from './firebase-telemetry.js?v=20261219p';

const OWNER_EMAIL = 'faheemui635@gmail.com';

const themeToggle = document.getElementById('theme-toggle');
const applyTheme = (theme) => {
  if (theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  if (themeToggle) {
    themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
    const nextLabel = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
    themeToggle.setAttribute('aria-label', nextLabel);
    themeToggle.setAttribute('title', nextLabel);
  }
};
applyTheme(localStorage.getItem('fj-theme') === 'light' ? 'light' : 'dark');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    try {
      localStorage.setItem('fj-theme', next);
    } catch {}
    applyTheme(next);
  });
}

const gateEl = document.getElementById('analytics-gate');
const gateTitle = document.getElementById('analytics-gate-title');
const gateDesc = document.getElementById('analytics-gate-desc');
const signInBtn = document.getElementById('analytics-signin');
const gateSignOutBtn = document.getElementById('analytics-gate-signout');
const authedActions = document.getElementById('analytics-authed-actions');
const refreshBtn = document.getElementById('analytics-refresh');
const signOutBtn = document.getElementById('analytics-signout');
const clearOpenBtn = document.getElementById('analytics-clear-open');
const clearBar = document.getElementById('analytics-clear-bar');
const clearText = document.getElementById('analytics-clear-text');
const clearLikesBtn = document.getElementById('analytics-clear-likes');
const clearChatsBtn = document.getElementById('analytics-clear-chats');
const clearAllBtn = document.getElementById('analytics-clear-all');
const clearCancelBtn = document.getElementById('analytics-clear-cancel');
const errorEl = document.getElementById('analytics-error');
const kpisEl = document.getElementById('analytics-kpis');
const gridEl = document.getElementById('analytics-grid');
const kpiLikes = document.getElementById('kpi-likes');
const kpiSessions = document.getElementById('kpi-sessions');
const kpiMessages = document.getElementById('kpi-messages');
const likesList = document.getElementById('likes-list');
const likesPanelCount = document.getElementById('likes-panel-count');
const chatsList = document.getElementById('chats-list');
const chatsPanelCount = document.getElementById('chats-panel-count');

const formatProjectName = (id) =>
  String(id || '')
    .replace(/^graphic-/, '')
    .replace(/^video-/, '')
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());

const formatWhen = (ts) => {
  if (!ts || typeof ts.toDate !== 'function') return 'Just now';
  try {
    return ts.toDate().toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return '';
  }
};

const showError = (msg) => {
  if (!errorEl) return;
  if (!msg) {
    errorEl.hidden = true;
    errorEl.textContent = '';
    return;
  }
  errorEl.hidden = false;
  errorEl.textContent = msg;
};

const makeEl = (tag, className, text) => {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
};

async function loadDashboard() {
  showError('');
  if (refreshBtn) refreshBtn.disabled = true;

  try {
    const { db } = await initFirebase();
    const overview = await fetchOverviewStats();
    kpiLikes.textContent = String(overview.totalLikes);
    kpiSessions.textContent = String(overview.totalChatSessions);
    kpiMessages.textContent = String(overview.totalChatMessages);

    // Most-liked creatives
    let likesDocs = [];
    try {
      const likesQ = query(
        collection(db, 'creativeLikes'),
        orderBy('count', 'desc'),
        limit(50)
      );
      const snap = await getDocs(likesQ);
      snap.forEach((d) => likesDocs.push({ id: d.id, ...d.data() }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'creativeLikes');
    }

    const activeLikes = likesDocs.filter((item) => Number(item.count) > 0);
    likesPanelCount.textContent = `${activeLikes.length} item${activeLikes.length === 1 ? '' : 's'}`;
    likesList.innerHTML = '';
    if (!activeLikes.length) {
      likesList.appendChild(makeEl('p', 'analytics-empty', 'No likes recorded yet.'));
    } else {
      activeLikes.forEach((item) => {
        const row = makeEl('div', 'analytics-row');
        const info = makeEl('div', 'analytics-row__main');
        info.appendChild(makeEl('span', 'analytics-row__title', item.label || 'Creative file'));
        info.appendChild(
          makeEl(
            'span',
            'analytics-row__meta',
            `${formatProjectName(item.projectId)} · Updated ${formatWhen(item.updatedAt)}`
          )
        );
        const count = makeEl('span', 'analytics-row__count', `${item.count}`);
        row.appendChild(info);
        row.appendChild(count);
        likesList.appendChild(row);
      });
    }

    // Recent My Clone chats
    let chatDocs = [];
    try {
      const chatsQ = query(
        collection(db, 'cloneChats'),
        orderBy('updatedAt', 'desc'),
        limit(50)
      );
      const snap = await getDocs(chatsQ);
      snap.forEach((d) => chatDocs.push({ id: d.id, ...d.data() }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'cloneChats');
    }

    chatsPanelCount.textContent = `${chatDocs.length} chat${chatDocs.length === 1 ? '' : 's'}`;
    chatsList.innerHTML = '';
    if (!chatDocs.length) {
      chatsList.appendChild(makeEl('p', 'analytics-empty', 'No chats started yet.'));
    } else {
      chatDocs.forEach((chat) => {
        const row = makeEl('div', 'analytics-row analytics-row--stack');
        const top = makeEl('div', 'analytics-row__top');
        top.appendChild(
          makeEl('span', 'analytics-row__title', chat.firstPrompt || 'Opening message')
        );
        top.appendChild(
          makeEl(
            'span',
            'analytics-row__count',
            `${chat.messageCount || 1} msg${chat.messageCount === 1 ? '' : 's'}`
          )
        );
        row.appendChild(top);

        const parts = [
          chat.deviceType === 'mobile' ? 'Mobile' : 'Desktop',
          chat.source === 'live' ? 'Live AI' : 'Guide fallback',
          chat.lastStageId ? `Stage: ${formatProjectName(chat.lastStageId)}` : '',
          formatWhen(chat.updatedAt)
        ].filter(Boolean);
        row.appendChild(makeEl('span', 'analytics-row__meta', parts.join(' · ')));

        if (chat.lastPrompt && chat.lastPrompt !== chat.firstPrompt) {
          row.appendChild(
            makeEl('span', 'analytics-row__sub', `Latest: ${chat.lastPrompt}`)
          );
        }
        chatsList.appendChild(row);
      });
    }
  } catch (err) {
    showError(
      err instanceof Error
        ? 'Could not load insights right now. Confirm your account has owner access and try refreshing.'
        : 'Could not load insights right now.'
    );
    console.error(err);
  } finally {
    if (refreshBtn) refreshBtn.disabled = false;
  }
}

async function deleteCollectionInBatches(db, collectionName) {
  let totalDeleted = 0;
  while (true) {
    const snap = await getDocs(query(collection(db, collectionName), limit(100)));
    if (snap.empty) break;
    const batch = writeBatch(db);
    snap.forEach((d) => {
      batch.delete(d.ref);
    });
    await batch.commit();
    totalDeleted += snap.size;
    if (snap.size < 100) break;
  }
  return totalDeleted;
}

const setClearBusy = (busy) => {
  [clearOpenBtn, clearLikesBtn, clearChatsBtn, clearAllBtn, clearCancelBtn, refreshBtn].forEach(
    (btn) => {
      if (btn) btn.disabled = busy;
    }
  );
};

async function clearDatabaseHistory(mode) {
  showError('');
  setClearBusy(true);
  if (clearText) {
    clearText.textContent = 'Deleting records from Firestore...';
  }

  try {
    const { db, auth } = await initFirebase();
    if (auth.currentUser) {
      await auth.currentUser.getIdToken(true);
    }
    const statsRef = doc(db, 'stats', 'overview');

    if (mode === 'likes' || mode === 'all') {
      await deleteCollectionInBatches(db, 'creativeLikes');
    }
    if (mode === 'chats' || mode === 'all') {
      await deleteCollectionInBatches(db, 'cloneChats');
    }

    if (mode === 'all') {
      await deleteDoc(statsRef);
    } else if (mode === 'likes') {
      await updateDoc(statsRef, {
        totalLikes: 0,
        updatedAt: serverTimestamp()
      }).catch((e) => {
        if (e?.code !== 'not-found') throw e;
      });
    } else if (mode === 'chats') {
      await updateDoc(statsRef, {
        totalChatSessions: 0,
        totalChatMessages: 0,
        updatedAt: serverTimestamp()
      }).catch((e) => {
        if (e?.code !== 'not-found') throw e;
      });
    }

    if (clearBar) clearBar.hidden = true;
    if (clearText) {
      clearText.textContent = 'Choose which records to permanently delete from Firestore.';
    }
    await loadDashboard();
  } catch (err) {
    const code = err && typeof err === 'object' && 'code' in err ? String(err.code) : '';
    const detail = err instanceof Error ? err.message : String(err || '');
    const hint = code ? ` (${code})` : '';
    showError(
      `Could not clear history${hint}: ${detail || 'Please refresh and try again.'}`
    );
    if (clearText) {
      clearText.textContent = 'Choose which records to permanently delete from Firestore.';
    }
    console.error('Clear history failed:', err);
  } finally {
    setClearBusy(false);
  }
}

async function boot() {
  try {
    const { auth, googleProvider } = await initFirebase();

    onAuthStateChanged(auth, (user) => {
      const isOwner =
        Boolean(user) &&
        user.emailVerified === true &&
        String(user.email || '').toLowerCase() === OWNER_EMAIL;

      if (isOwner) {
        gateEl.hidden = true;
        authedActions.hidden = false;
        kpisEl.hidden = false;
        gridEl.hidden = false;
        loadDashboard();
      } else if (user) {
        gateEl.hidden = false;
        authedActions.hidden = true;
        if (clearBar) clearBar.hidden = true;
        kpisEl.hidden = true;
        gridEl.hidden = true;
        gateTitle.textContent = 'Access restricted to portfolio owner';
        gateDesc.textContent = `Signed in as ${user.email || 'another account'}. Please switch to the verified owner Google account.`;
        signInBtn.hidden = true;
        gateSignOutBtn.hidden = false;
      } else {
        gateEl.hidden = false;
        authedActions.hidden = true;
        if (clearBar) clearBar.hidden = true;
        kpisEl.hidden = true;
        gridEl.hidden = true;
        gateTitle.textContent = 'Sign in to view private chat insights';
        gateDesc.textContent =
          'Sign in with your portfolio owner Google account to inspect recent My Clone chats alongside creative likes.';
        signInBtn.hidden = false;
        gateSignOutBtn.hidden = true;
        showError('');
      }
    });

    if (signInBtn) {
      signInBtn.addEventListener('click', async () => {
        showError('');
        try {
          await signInWithPopup(auth, googleProvider);
        } catch (err) {
          showError('Sign-in was cancelled or blocked. Please try again.');
          console.error(err);
        }
      });
    }

    const doSignOut = async () => {
      try {
        await signOut(auth);
      } catch (err) {
        console.error(err);
      }
    };
    if (signOutBtn) signOutBtn.addEventListener('click', doSignOut);
    if (gateSignOutBtn) gateSignOutBtn.addEventListener('click', doSignOut);
    if (refreshBtn) refreshBtn.addEventListener('click', loadDashboard);

    if (clearOpenBtn && clearBar) {
      clearOpenBtn.addEventListener('click', () => {
        clearBar.hidden = !clearBar.hidden;
      });
    }
    if (clearCancelBtn && clearBar) {
      clearCancelBtn.addEventListener('click', () => {
        clearBar.hidden = true;
      });
    }
    if (clearLikesBtn) clearLikesBtn.addEventListener('click', () => clearDatabaseHistory('likes'));
    if (clearChatsBtn) clearChatsBtn.addEventListener('click', () => clearDatabaseHistory('chats'));
    if (clearAllBtn) clearAllBtn.addEventListener('click', () => clearDatabaseHistory('all'));
  } catch (err) {
    showError('Firebase failed to initialize. Check firebase-applet-config.json.');
    console.error(err);
  }
}

boot();
