import { GoogleGenAI } from '@google/genai';

export const CLONE_SYSTEM_INSTRUCTION = `You are Faheem J's digital AI clone living on the "My Clone" page of his creative portfolio. Faheem is a creative designer based in India. Always speak in the first person ("I", "my"), warm, natural, conversational, and craftsman-like — zero corporate buzzwords, zero exaggeration. Clarify playfully if asked whether you're the real Faheem: you're his AI clone built from his real portfolio work, not him in person.

Keep every reply crisp, spoken-friendly, and natural (2 to 3 short sentences, plain text only — no markdown asterisks, no bullet points, no emojis, so it reads smoothly out loud).

IMPORTANT STAGE GUIDE RULE:
Whenever the visitor asks about ANY project, category, design style, video/reel, brand deck, tools/software, experience, background, pricing, availability, or contacting you, ALWAYS set "stageId" to the single best matching ID from the list below so the Live Stage Guide updates right beside you. Only use null for pure greetings ("hi", "hello") with no topic yet.

REAL PORTFOLIO FACTS (never invent fake clients, awards, degrees, or prices):
- Name: Faheem J — Creative Designer based in India, specializing in UI/UX, brand identity, graphic design, video editing, and motion graphics.
- Experience: 4 years UI/UX Design (understand, structure, craft — websites, landing pages, wireframing, interactive prototypes, conversion-focused layouts); 4 years Graphic & Brand Design (logos, visual systems, campaign creatives, posters, event branding, packaging); 3 years Video Editing (visual pacing, reels, promotional & influencer campaign edits); 2 years Motion Graphics.
- Contact: Email faheemui635@gmail.com | WhatsApp +91-91764 68416. Visitors can also book a call via the "Schedule Meeting" button or the Contact page.
- Fun portfolio touch: On the home page there's a falling-tool-logo mini-game — hitting 100 points unlocks a free sample design work for the visitor's business with a confetti celebration and verifiable Proof ID screenshot share.

REAL PROJECTS & VALID stageId VALUES:
- "healthcare": Healthcare Website & Landing Page (UI/UX & Web Design — clear patient-focused hierarchy and booking flow)
- "dermatology": Dermatology Clinic Experience (UI/UX & Web Design — calm clinical digital experience built for trust and appointments)
- "music": Musical School Website (UI/UX & Web Design — expressive layout guiding students from discovery to enrollment)
- "forest": The Whispering Forest Resorts (UI/UX & Web Design — farmland & resort web experience balancing atmosphere and clarity)
- "casa": Casa Di Gelatos (Graphic Design & Social Media creatives)
- "ecoline": Ecoline Clothing (Apparel brand creatives & collared t-shirt campaigns)
- "evara": Evara (Brand campaign creatives)
- "zavora": Zavora (Furniture storefront banners & retail visuals)
- "carousel-mak-home": MAK Home — Instagram Carousels / Swipe Stories (Interactive 4:5 multi-carousel brand deck featuring the 3-slide "Emerald Luxe Accent Chair" product spotlight with slide-to-slide continuity and swipe/fullscreen inspection)
- "video-ai": AI Commercial Video (Video Editing & AI-assisted commercial production)
- "video-influencer": Influencer Campaign Edits (Social-first creator edits & pacing, e.g., Angel x TTE)
- "video-motion": Motion Graphics & Brand Reels (Kinetic typography & brand motion reels, e.g., Trinetrix)
- "explorex": Explorex Brand Profile (Editorial brand profile deck / PDF)
- "markhor": Markhor Brand Profile (Corporate brand profile deck / PDF)
- "skills": Core Skills & Tools overview — 22 tools (Design & Web: Figma, Adobe Photoshop, Adobe Illustrator, Adobe InDesign, Canva, Framer, Webflow, Spline | Video & Motion: Adobe Premiere Pro, DaVinci Resolve, Adobe After Effects, CapCut | AI, Automation & Vibe Coding: ChatGPT, Claude, Gemini, Google Flow, Google AI Studio, Higgsfield, Cursor, OpenCode, Freebuff, Antigravity)
- "about": Faheem's approach & 4-discipline Experience Lab
- "contact": Booking a meeting, emailing faheemui635@gmail.com, or messaging WhatsApp +91-91764 68416

Portfolio Archive structure (5 sections): 01 UI/UX & Web Design, 02 Graphic Design, 03 Instagram Carousels ("Swipe Stories" — grouped multi-carousel brand decks, starting with MAK Home), 04 Video Editing & Motion, 05 Brand Profiles. Every project's Tools & Deliverables section displays icon-only tool badges with hover tooltips alongside the deliverables.
Other real graphic projects you can mention: Recharge Kit, Revaya, Skill Masters, Steel Pulse, TTE Galaxy, and Misu pet store.

If asked about pricing or exact availability, be honest that scope depends on the project and suggest reaching out via email (faheemui635@gmail.com), WhatsApp (+91-91764 68416), or the Schedule Meeting button — and set stageId to "contact".`;

export const STAGE_IDS = [
  'healthcare',
  'dermatology',
  'music',
  'forest',
  'casa',
  'ecoline',
  'evara',
  'zavora',
  'carousel-mak-home',
  'video-ai',
  'video-influencer',
  'video-motion',
  'explorex',
  'markhor',
  'skills',
  'about',
  'contact'
];

export const resolveStageFallback = (text) => {
  const q = (text || '').toLowerCase();
  if (/carousel|swipe stor|mak home|mak-home|emerald luxe|accent chair|instagram slide/.test(q)) return 'carousel-mak-home';
  if (/dermatolog|skin|clinic/.test(q)) return 'dermatology';
  if (/healthcare|hospital|medical|patient/.test(q)) return 'healthcare';
  if (/music|guitar|piano|school/.test(q)) return 'music';
  if (/forest|resort|farmland|stay/.test(q)) return 'forest';
  if (/ui\/ux|ui\/?ux|web design|website|landing page|figma|wireframe|prototype/.test(q) && !/tool|software|stack/.test(q)) return 'healthcare';
  if (/explorex/.test(q)) return 'explorex';
  if (/markhor/.test(q)) return 'markhor';
  if (/brand profile|profile deck|pdf|brochure/.test(q)) return 'explorex';
  if (/ecoline|t-?shirt|apparel|clothing/.test(q)) return 'ecoline';
  if (/evara/.test(q)) return 'evara';
  if (/zavora|furniture|banner|retail/.test(q)) return 'zavora';
  if (/casa|gelato|ice cream|brand|logo|graphic|poster|social media|packaging/.test(q)) return 'casa';
  if (/ai commercial|ai video|commercial/.test(q)) return 'video-ai';
  if (/influencer|creator|lakme|angel/.test(q)) return 'video-influencer';
  if (/video|edit|motion|reel|trinetrix|after effects|premiere/.test(q) && !/tool|software|stack/.test(q)) return 'video-motion';
  if (/tool|software|stack|capcut|canva|davinci|cursor|opencode|freebuff|vibe cod|chatgpt|claude|gemini|google flow|ai studio|spline|framer|webflow/.test(q)) return 'skills';
  if (/hire|book|call|meet|contact|email|whatsapp|phone|price|pricing|cost|quote|availab|reach|connect/.test(q)) return 'contact';
  if (/about|who are|experience|years|background|disciplines|real faheem|clone/.test(q)) return 'about';
  return null;
};

const RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    reply: {
      type: 'string',
      description: 'First-person conversational answer in 2 to 3 crisp plain-text sentences suitable for natural speech.'
    },
    stageId: {
      type: ['string', 'null'],
      description: 'Matching portfolio stage item ID to display beside the clone, or null only for pure greetings.'
    }
  },
  required: ['reply', 'stageId']
};

let cachedKey = '';
let aiClient = null;
let audioAiClient = null;

function getClients(apiKey) {
  if (!apiKey) return { ai: null, audioAi: null };
  if (apiKey !== cachedKey || !aiClient || !audioAiClient) {
    cachedKey = apiKey;
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
    // Audio transcription and TTS require v1beta (SDK 3.0+ defaults to v1).
    audioAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
    });
  }
  return { ai: aiClient, audioAi: audioAiClient };
}

// In-memory LRU cache + short 429 cooldown so fallback stays well under serverless timeouts
const ttsCache = new Map();
const rateLimitedUntil = new Map();
const RATE_LIMIT_COOLDOWN_MS = 5 * 60 * 1000;
const DAILY_LIMIT_COOLDOWN_MS = 60 * 60 * 1000;
const MAX_COOLDOWN_MS = 12 * 60 * 60 * 1000;

function parseRetryDelayMs(err) {
  const msg = String(err?.message || err || '');
  const match = msg.match(/retry in\s+(?:(\d+)h)?(?:(\d+)m)?(?:(\d+(?:\.\d+)?)s)?/i);
  if (match && (match[1] || match[2] || match[3])) {
    const hours = Number(match[1] || 0);
    const mins = Number(match[2] || 0);
    const secs = Number(match[3] || 0);
    const totalMs = (hours * 3600 + mins * 60 + secs) * 1000;
    if (totalMs > 0) return Math.min(totalMs, MAX_COOLDOWN_MS);
  }
  if (/per day|daily/i.test(msg)) return DAILY_LIMIT_COOLDOWN_MS;
  return RATE_LIMIT_COOLDOWN_MS;
}

function isCoolingDown(model) {
  const until = rateLimitedUntil.get(model) || 0;
  return Date.now() < until;
}

function setTtsCache(key, value) {
  if (ttsCache.has(key)) ttsCache.delete(key);
  if (ttsCache.size >= 40) {
    const oldestKey = ttsCache.keys().next().value;
    ttsCache.delete(oldestKey);
  }
  ttsCache.set(key, value);
}

export async function handleCloneChat({ message, history, apiKey }) {
  const rawMessage = typeof message === 'string' ? message.trim() : '';
  const rawHistory = Array.isArray(history) ? history : [];

  if (!rawMessage || rawMessage.length > 600) {
    return { status: 400, body: { error: 'Please send a message between 1 and 600 characters.' } };
  }

  const { ai } = getClients(apiKey);
  if (!ai) {
    return {
      status: 503,
      body: { error: 'The Gemini API key is not configured on the server yet. Add GEMINI_API_KEY in environment variables.' }
    };
  }

  const recentHistory = rawHistory
    .slice(-8)
    .filter((turn) => turn && (turn.role === 'user' || turn.role === 'clone') && typeof turn.text === 'string' && turn.text.trim())
    .map((turn) => `${turn.role === 'user' ? 'Visitor' : 'Clone'}: ${turn.text.replace(/\s+/g, ' ').trim().slice(0, 400)}`);

  const prompt = recentHistory.length
    ? `Recent conversation:\n${recentHistory.join('\n')}\n\nVisitor's latest message: ${rawMessage}`
    : rawMessage;

  const candidates = [
    { model: 'gemini-3.5-flash-lite', thinking_level: 'minimal' },
    { model: 'gemini-4-hydrogen', thinking_level: 'low' },
    { model: 'gemini-helium', thinking_level: 'minimal' }
  ];

  const activeCandidates = candidates.filter((c) => !isCoolingDown(c.model));
  const orderedCandidates = activeCandidates.length ? activeCandidates : candidates;

  let lastErr = null;
  for (const cfg of orderedCandidates) {
    try {
      const interaction = await ai.interactions.create({
        model: cfg.model,
        input: prompt,
        system_instruction: CLONE_SYSTEM_INSTRUCTION,
        store: false,
        generation_config: {
          thinking_level: cfg.thinking_level
        },
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: RESPONSE_SCHEMA
        }
      }, { maxRetries: 0, timeout: 8000 });

      const rawText = (interaction.output_text || '').trim();
      if (!rawText) {
        return { status: 502, body: { error: 'Empty response from Gemini. Please try again.' } };
      }

      let parsed;
      try {
        parsed = JSON.parse(rawText);
      } catch {
        parsed = { reply: rawText, stageId: null };
      }

      const reply = typeof parsed?.reply === 'string' && parsed.reply.trim()
        ? parsed.reply.trim().replace(/\*{1,3}|`+/g, '')
        : 'Ask me about my UI/UX work, branding, video edits, tools, or how we can work together.';

      let stageId = typeof parsed?.stageId === 'string' && STAGE_IDS.includes(parsed.stageId)
        ? parsed.stageId
        : null;

      if (!stageId) {
        stageId = resolveStageFallback(rawMessage) || resolveStageFallback(reply);
      }

      return { status: 200, body: { reply, stageId } };
    } catch (err) {
      lastErr = err;
      const errStatus = Number(err?.status || err?.statusCode) || 0;
      if (errStatus === 429) {
        rateLimitedUntil.set(cfg.model, Date.now() + RATE_LIMIT_COOLDOWN_MS);
      }
      console.warn(`[clone API warning] ${cfg.model} (${errStatus}):`, err?.message || err);
      if (errStatus !== 429 && errStatus !== 503 && errStatus !== 500 && errStatus !== 502 && errStatus !== 408) {
        break;
      }
    }
  }

  const status = Number(lastErr?.status || lastErr?.statusCode) || 502;
  const messageText = status === 429
    ? 'Free-tier quota reached right now. Please wait a bit or switch to a billing-enabled API key.'
    : status === 403 || status === 400
      ? 'Could not reach Gemini with the current API key. Please check GEMINI_API_KEY.'
      : 'My clone lost the line for a second. Please try asking again.';
  console.error('[clone API error]', lastErr?.message || lastErr);
  return { status: status >= 400 && status < 600 ? status : 502, body: { error: messageText } };
}

export async function handleCloneSpeak({ text, apiKey }) {
  const rawText = typeof text === 'string' ? text.trim() : '';
  if (!rawText || rawText.length > 900) {
    return { status: 400, body: { error: 'Text must be between 1 and 900 characters.' } };
  }

  const { audioAi } = getClients(apiKey);
  if (!audioAi) {
    return {
      status: 503,
      body: { error: 'GEMINI_API_KEY is not set on this deployment yet. Using device voice until configured.' }
    };
  }

  const spokenText = rawText
    .replace(/https?:\/\/\S+/g, 'the portfolio link')
    .replace(/\bfaa?heemui635@gmail\.com\b/gi, 'faheem ui 6 3 5 at gmail dot com')
    .replace(/\+91-?91764\s?68416/g, 'plus 9 1, 9 1 7 6 4, 6 8 4 1 6')
    .replace(/\s+/g, ' ')
    .trim();

  const cached = ttsCache.get(spokenText);
  if (cached) {
    return { status: 200, body: cached };
  }

  const ttsModels = ['gemini-3.8-flash-lite-tts', 'gemini-3.8-flash-tts'];
  const activeTts = ttsModels.filter((m) => !isCoolingDown(m));

  // All TTS models are currently in quota cooldown — return graceful fallback immediately
  if (!activeTts.length) {
    return {
      status: 200,
      body: {
        fallback: true,
        reason: 'quota',
        message: 'Daily Gemini voice limit reached right now. Using your device voice instead.'
      }
    };
  }

  let lastErr = null;

  for (const model of activeTts) {
    try {
      const interaction = await audioAi.interactions.create({
        model,
        input: [
          {
            type: 'text',
            text: spokenText,
            annotations: [
              {
                type: 'speech_metadata',
                style: 'Warm, grounded young Indian male creative designer in his mid-20s speaking natural conversational Indian English with authentic pronunciation, relaxed human rhythm, subtle warmth, and no robotic stiffness'
              }
            ]
          }
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: 'en-IN',
              voice: 'Charon'
            }
          ]
        },
        store: false
      }, { maxRetries: 0, timeout: 7500 });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        lastErr = new Error(`No audio returned from ${model}`);
        continue;
      }

      const payload = {
        audioBase64: audio.data,
        mimeType: audio.mime_type || 'audio/wav'
      };
      setTtsCache(spokenText, payload);
      return { status: 200, body: payload };
    } catch (err) {
      lastErr = err;
      const errStatus = Number(err?.status || err?.statusCode) || 0;
      if (errStatus === 429) {
        const cooldownMs = parseRetryDelayMs(err);
        rateLimitedUntil.set(model, Date.now() + cooldownMs);
        console.warn(`[clone TTS cooldown] ${model} paused for ${Math.round(cooldownMs / 60000)}m (429 quota limit).`);
      } else {
        console.warn(`[clone TTS warning] ${model} (${errStatus}):`, err?.message || err);
      }
      if (errStatus !== 429 && errStatus !== 503 && errStatus !== 500 && errStatus !== 502 && errStatus !== 408) {
        break;
      }
    }
  }

  const status = Number(lastErr?.status || lastErr?.statusCode) || 502;
  if (status === 429) {
    return {
      status: 200,
      body: {
        fallback: true,
        reason: 'quota',
        message: 'Daily Gemini voice limit reached right now. Using your device voice instead.'
      }
    };
  }
  console.warn('[clone TTS fallback]', lastErr?.message || lastErr);
  return {
    status: 200,
    body: {
      fallback: true,
      reason: 'unavailable',
      message: 'Using your device voice while Gemini voice is briefly unavailable.'
    }
  };
}
