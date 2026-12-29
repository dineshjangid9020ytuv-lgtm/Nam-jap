import { createClient } from "@supabase/supabase-js";
import "./style.css";

const root = document.querySelector("#app");
const DB_NAME = "bhakti-naam-jap";
const DB_VERSION = 1;
const MALASIZE = 108;
const TZ_DEFAULT = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
const MANTRAS = [
  { id: "hare-ram", text: "हरे राम हरे राम, राम राम हरे हरे", en: "Hare Ram" },
  { id: "hare-krishna", text: "हरे कृष्ण हरे कृष्ण, कृष्ण कृष्ण हरे हरे", en: "Hare Krishna" },
  { id: "om-namah-shivaya", text: "ॐ नमः शिवाय", en: "Om Namah Shivaya" },
  { id: "shri-ram", text: "श्री राम जय राम जय जय राम", en: "Shri Ram Jai Ram" }
];

const STRINGS = {
  en: {
    app: "Bhakti Naam Jap", tagline: "A quiet place for your daily practice",
    home: "Home", chant: "Naam Jap", stats: "Statistics", games: "Game Mode",
    settings: "Settings", more: "More", language: "Language", theme: "Theme",
    mantra: "Mantra", day: "Day", night: "Night", system: "System",
    welcome: "Welcome to your practice", welcomeSub: "Take a peaceful moment. Every tap is counted and saved on this device.",
    today: "Today", total: "Lifetime total", malas: "Completed malas",
    progress: "Daily progress", target: "Daily target", remaining: "Remaining",
    startChant: "Start Naam Jap", continueChant: "Continue Chanting",
    tapCount: "Tap to Count", tapHint: "Tap the mala or anywhere in this area",
    currentMala: "Current mala", elapsed: "Active time", recent: "Recent chanting",
    noHistory: "Your chanting history will appear here.", timer: "Timer",
    countUp: "Count up", countdown: "Countdown", minutes: "Minutes",
    start: "Start", pause: "Pause", resume: "Resume", finish: "Finish",
    reset: "Reset", timerDone: "Timer complete. Take a peaceful breath.",
    fullscreen: "Fullscreen", back: "Back", fullscreenBack: "Exit fullscreen",
    weekly: "Last seven days", longest: "Longest timer session",
    sessions: "Timer sessions", targetHistory: "Target changes",
    gamesTitle: "Devotional games", gamesSub: "Game scores are kept separate from Naam Jap totals.",
    bubbleTitle: "Naam Bubble Pop", bubbleDesc: "Tap mantra bubbles as they gently appear. Reach 20 to complete a round.",
    snakeTitle: "Naam Snake", snakeDesc: "Collect mantra tags. The snake wraps at every edge; avoid its own body.",
    play: "Play", score: "Score", best: "Best score", collected: "Mantras collected",
    instructionsBubble: "Tap mantra bubbles to collect them. Each pop adds one game point; it never changes your chanting count.",
    instructionsSnake: "Use arrow keys, WASD, swipe, or the direction pad. Cross an edge to appear on the opposite side.",
    pause: "Pause game", resumeGame: "Resume game", restart: "Play again",
    exitGame: "Exit game", gameOver: "Game Over", roundComplete: "Round complete",
    pop: "Pop mantra bubble", up: "Up", down: "Down", left: "Left", right: "Right",
    profile: "Profile", login: "Login / Register", logout: "Log out",
    guest: "Guest mode", guestInfo: "Your guest activity is saved on this device.",
    data: "Data management", export: "Export my data", deleteAccount: "Delete account and cloud data",
    clearGuest: "Delete guest data on this device", merge: "Merge this device’s guest activity after login",
    cloudReady: "Cloud account available", cloudMissing: "Cloud accounts need Supabase setup. Guest mode works without it.",
    syncLocal: "Saved on this device", syncPending: "Saved locally; waiting to sync",
    syncing: "Syncing securely…", synced: "Cloud data up to date", offline: "Offline — your activity is saved locally",
    syncError: "Sync could not finish. Your local data is safe; it will retry.",
    save: "Save settings", timezone: "Time zone", targetSaved: "Daily target saved.",
    themeChanged: "Theme updated.", languageChanged: "Language updated.",
    about: "About", aboutText: "Bhakti Naam Jap is a calm devotional space for mantra repetition, a traditional 108-bead mala, personal targets and mindful progress.",
    aboutDetail: "The two optional games are a light devotional activity. Their scores are always stored separately and never contribute to actual chanting totals.",
    contact: "Contact Us", creator: "Created by", instagram: "Instagram", youtube: "YouTube",
    privacy: "Privacy", terms: "Terms", help: "Help",
    privacyText: "Guest chanting records and preferences are stored locally in this browser. If you configure an account, records are synced to your own Supabase account. The application does not include analytics or advertising. Export or delete your data from Data Management.",
    termsText: "Use this application as a personal devotional and wellbeing tool. Game activity is separate from actual chanting. Keep your own backups of important exported records.",
    helpText: "Tap the mala or Tap to Count. One successful tap adds one chant. The 108th tap completes a mala. Use the timer controls independently; timers do not add chants. Games never add to chanting totals.",
    noTarget: "Set a daily target in Settings to see your progress.",
    noGames: "No game sessions yet.", account: "Account", email: "Email",
    password: "Password", name: "Display name", forgot: "Forgot password?",
    signUp: "Create account", signIn: "Sign in", sendReset: "Send reset email",
    updatePassword: "Set new password", continueGuest: "Continue as guest",
    loginMergeInfo: "Guest history can be merged into this account. Matching record IDs prevent duplicate sync.",
    cloudSetup: "To enable accounts and cloud backup, configure the Supabase values in your .env file and run the included SQL schema.",
    loginSuccess: "Signed in.", signupSent: "Account request sent. Check your email if confirmation is enabled.",
    resetSent: "Password reset email requested.", logoutSuccess: "Logged out.",
    authError: "Authentication could not be completed. Check your details and network.",
    targetComplete: "Daily target reached. Beautiful practice.",
    malaComplete: "One complete mala. May your practice bring peace.",
    exportDone: "Your data export is ready.", deleteConfirm: "This permanently deletes this account and its cloud records. Continue?",
    clearConfirm: "This permanently deletes guest records stored on this device. Continue?",
    deleteFailed: "Could not delete account. Your data has not been cleared.",
    deleteSuccess: "Account deletion requested and local account records cleared.",
    clearSuccess: "Guest records cleared from this device.",
    storageError: "Local storage could not save this action. Check available browser storage.",
    install: "Install app", installHelp: "Use your browser’s Install or Add to Home Screen option.",
    startError: "Choose a valid timer duration.", noNetwork: "No internet connection",
    targetEmpty: "No target set", chartCount: "chants", noAccount: "Guest",
    gamePause: "Paused", accountLocal: "Guest data stays on this device until you export or sign in.",
    titlePrivacy: "Privacy information", titleTerms: "Terms of use", titleHelp: "How to use",
    scoreSeparate: "Game scores are not chanting", count: "chants", close: "Close"
  },
  hi: {
    app: "भक्ति नाम जप", tagline: "आपकी दैनिक साधना के लिए शांत स्थान",
    home: "मुखपृष्ठ", chant: "नाम जप", stats: "आँकड़े", games: "खेल",
    settings: "सेटिंग्स", more: "और", language: "भाषा", theme: "थीम",
    mantra: "मंत्र", day: "दिन", night: "रात", system: "सिस्टम",
    welcome: "आपकी साधना में आपका स्वागत है", welcomeSub: "शांत मन से जप करें। हर स्पर्श गिना जाता है और इस डिवाइस पर सहेजा जाता है।",
    today: "आज", total: "कुल जप", malas: "पूर्ण मालाएँ",
    progress: "आज की प्रगति", target: "दैनिक लक्ष्य", remaining: "बाकी",
    startChant: "नाम जप शुरू करें", continueChant: "जप जारी रखें",
    tapCount: "जप के लिए स्पर्श करें", tapHint: "माला या इस क्षेत्र में कहीं भी स्पर्श करें",
    currentMala: "वर्तमान माला", elapsed: "सक्रिय समय", recent: "हाल का जप",
    noHistory: "आपका जप इतिहास यहाँ दिखाई देगा।", timer: "टाइमर",
    countUp: "आगे गिनें", countdown: "उलटी गिनती", minutes: "मिनट",
    start: "शुरू करें", pause: "रोकें", resume: "फिर शुरू करें", finish: "समाप्त करें",
    reset: "रीसेट", timerDone: "टाइमर पूरा हुआ। एक शांत साँस लें।",
    fullscreen: "पूर्ण स्क्रीन", back: "वापस", fullscreenBack: "पूर्ण स्क्रीन से बाहर",
    weekly: "पिछले सात दिन", longest: "सबसे लंबा टाइमर सत्र",
    sessions: "टाइमर सत्र", targetHistory: "लक्ष्य में बदलाव",
    gamesTitle: "भक्ति खेल", gamesSub: "खेल के अंक नाम जप के कुल आँकड़ों से अलग रखे जाते हैं।",
    bubbleTitle: "नाम बबल पॉप", bubbleDesc: "धीरे-धीरे आने वाले मंत्र बुलबुलों को स्पर्श करें। 20 तक पहुँचकर राउंड पूरा करें।",
    snakeTitle: "नाम स्नेक", snakeDesc: "मंत्र टैग इकट्ठा करें। साँप हर किनारे से दूसरी ओर जाता है; अपने शरीर से न टकराएँ।",
    play: "खेलें", score: "अंक", best: "सर्वश्रेष्ठ अंक", collected: "एकत्र मंत्र",
    instructionsBubble: "मंत्र बुलबुलों को स्पर्श करें। हर पॉप एक खेल अंक जोड़ता है; जप की गिनती नहीं बदलती।",
    instructionsSnake: "तीर कुंजियाँ, WASD, स्वाइप या दिशा बटन उपयोग करें। किनारे से बाहर जाकर विपरीत ओर आएँ।",
    pause: "खेल रोकें", resumeGame: "खेल जारी रखें", restart: "फिर खेलें",
    exitGame: "खेल छोड़ें", gameOver: "खेल समाप्त", roundComplete: "राउंड पूरा हुआ",
    pop: "मंत्र बुलबुला पॉप करें", up: "ऊपर", down: "नीचे", left: "बाएँ", right: "दाएँ",
    profile: "प्रोफ़ाइल", login: "लॉगिन / पंजीकरण", logout: "लॉग आउट",
    guest: "अतिथि मोड", guestInfo: "अतिथि गतिविधि इसी डिवाइस पर सहेजी जाती है।",
    data: "डेटा प्रबंधन", export: "मेरा डेटा निर्यात करें", deleteAccount: "खाता और क्लाउड डेटा हटाएँ",
    clearGuest: "इस डिवाइस का अतिथि डेटा हटाएँ", merge: "लॉगिन के बाद इस डिवाइस का अतिथि जप जोड़ें",
    cloudReady: "क्लाउड खाता उपलब्ध", cloudMissing: "क्लाउड खाते के लिए Supabase सेटअप चाहिए। अतिथि मोड बिना सेटअप के चलता है।",
    syncLocal: "इस डिवाइस पर सहेजा गया", syncPending: "स्थानीय रूप से सहेजा; सिंक की प्रतीक्षा में",
    syncing: "सुरक्षित रूप से सिंक हो रहा है…", synced: "क्लाउड डेटा अपडेट है", offline: "ऑफ़लाइन — गतिविधि स्थानीय रूप से सहेजी गई",
    syncError: "सिंक पूरा नहीं हो सका। स्थानीय डेटा सुरक्षित है; फिर प्रयास होगा।",
    save: "सेटिंग्स सहेजें", timezone: "समय क्षेत्र", targetSaved: "दैनिक लक्ष्य सहेजा गया।",
    themeChanged: "थीम बदल गई।", languageChanged: "भाषा बदल गई।",
    about: "परिचय", aboutText: "भक्ति नाम जप मंत्र दोहराने, पारंपरिक 108-मोती माला, व्यक्तिगत लक्ष्य और शांत प्रगति के लिए एक सरल भक्ति स्थान है।",
    aboutDetail: "दो वैकल्पिक खेल हल्की भक्ति गतिविधि हैं। उनके अंक हमेशा अलग सहेजे जाते हैं और वास्तविक जप में नहीं जुड़ते।",
    contact: "संपर्क करें", creator: "निर्माता", instagram: "इंस्टाग्राम", youtube: "यूट्यूब",
    privacy: "गोपनीयता", terms: "नियम", help: "सहायता",
    privacyText: "अतिथि जप और पसंद इस ब्राउज़र में स्थानीय रूप से सहेजे जाते हैं। खाता सेट करने पर रिकॉर्ड आपके Supabase खाते में सिंक होते हैं। ऐप में विज्ञापन या एनालिटिक्स नहीं हैं। डेटा प्रबंधन से डेटा निर्यात या हटाएँ।",
    termsText: "इस ऐप का उपयोग व्यक्तिगत भक्ति और कल्याण के साधन के रूप में करें। खेल गतिविधि वास्तविक जप से अलग है। महत्वपूर्ण निर्यात किए गए रिकॉर्ड का अपना बैकअप रखें।",
    helpText: "माला या जप बटन स्पर्श करें। हर सफल स्पर्श एक जप जोड़ता है। 108वाँ स्पर्श माला पूरी करता है। टाइमर अलग है और जप नहीं जोड़ता। खेल जप की गिनती में नहीं जुड़ते।",
    noTarget: "प्रगति देखने के लिए सेटिंग्स में दैनिक लक्ष्य रखें।",
    noGames: "अभी कोई खेल सत्र नहीं।", account: "खाता", email: "ईमेल",
    password: "पासवर्ड", name: "प्रदर्शित नाम", forgot: "पासवर्ड भूल गए?",
    signUp: "खाता बनाएँ", signIn: "साइन इन", sendReset: "रीसेट ईमेल भेजें",
    updatePassword: "नया पासवर्ड रखें", continueGuest: "अतिथि के रूप में जारी रखें",
    loginMergeInfo: "अतिथि इतिहास इस खाते में जोड़ा जा सकता है। स्थिर रिकॉर्ड ID डुप्लिकेट सिंक रोकती हैं।",
    cloudSetup: "खाते और क्लाउड बैकअप के लिए .env में Supabase मान रखें और दिया हुआ SQL स्कीमा चलाएँ।",
    loginSuccess: "साइन इन हो गया।", signupSent: "खाता अनुरोध भेजा गया। पुष्टि चालू हो तो ईमेल देखें।",
    resetSent: "पासवर्ड रीसेट ईमेल का अनुरोध किया गया।", logoutSuccess: "लॉग आउट हो गया।",
    authError: "प्रमाणीकरण पूरा नहीं हुआ। विवरण और नेटवर्क जाँचें।",
    targetComplete: "दैनिक लक्ष्य पूरा हुआ। सुंदर साधना।",
    malaComplete: "एक माला पूरी हुई। आपकी साधना शांति लाए।",
    exportDone: "आपका डेटा निर्यात तैयार है।", deleteConfirm: "यह खाता और इसका क्लाउड डेटा स्थायी रूप से हटाएगा। जारी रखें?",
    clearConfirm: "यह डिवाइस का अतिथि डेटा स्थायी रूप से हटाएगा। जारी रखें?",
    deleteFailed: "खाता हटाया नहीं जा सका। डेटा साफ़ नहीं किया गया।",
    deleteSuccess: "खाता हटाने का अनुरोध हुआ और स्थानीय खाता रिकॉर्ड साफ़ हुए।",
    clearSuccess: "इस डिवाइस से अतिथि रिकॉर्ड साफ़ हुए।",
    storageError: "स्थानीय स्टोरेज यह क्रिया सहेज नहीं सका। ब्राउज़र स्टोरेज जाँचें।",
    install: "ऐप इंस्टॉल करें", installHelp: "ब्राउज़र का Install या Add to Home Screen विकल्प उपयोग करें।",
    startError: "टाइमर की सही अवधि चुनें।", noNetwork: "इंटरनेट कनेक्शन नहीं",
    targetEmpty: "लक्ष्य सेट नहीं", chartCount: "जप", noAccount: "अतिथि",
    titlePrivacy: "गोपनीयता जानकारी", titleTerms: "उपयोग की शर्तें", titleHelp: "उपयोग कैसे करें",
    scoreSeparate: "खेल के अंक जप में नहीं जुड़ते", count: "जप", close: "बंद करें"
  }
};

const t = (key) => (STRINGS[state.lang] || STRINGS.en)[key] || STRINGS.en[key] || key;
const esc = (value = "") => String(value).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));
const uuid = () => crypto.randomUUID
  ? crypto.randomUUID()
  : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      return (c === "x" ? r : (r & 3 | 8)).toString(16);
    });

const DEFAULT_PREFS = {
  language: "en",
  theme: "system",
  mantra: MANTRAS[0].id,
  target: 108,
  timezone: TZ_DEFAULT,
  countdownMinutes: 15,
  updatedAt: "1970-01-01T00:00:00.000Z",
  targetHistory: []
};

class LocalDB {
  constructor() { this.db = null; }

  open() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION);
      request.onupgradeneeded = () => {
        const db = request.result;
        for (const name of ["meta", "events", "games", "timers", "queue"]) {
          if (!db.objectStoreNames.contains(name)) {
            const store = db.createObjectStore(name, { keyPath: name === "meta" ? "key" : "id" });
            if (name !== "meta" && name !== "queue") store.createIndex("by_user", "user_id");
          }
        }
      };
      request.onsuccess = () => { this.db = request.result; resolve(); };
      request.onerror = () => reject(request.error);
    });
  }

  get(store, key) {
    return new Promise((resolve, reject) => {
      const req = this.db.transaction(store).objectStore(store).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  all(store) {
    return new Promise((resolve, reject) => {
      const req = this.db.transaction(store).objectStore(store).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });
  }

  async meta(key, fallback = null) {
    const row = await this.get("meta", key);
    return row ? row.value : fallback;
  }

  async setMeta(key, value) {
    return this.write("meta", { key, value });
  }

  write(store, row) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(store, "readwrite");
      tx.objectStore(store).put(row);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    });
  }

  saveQueued(store, row, kind) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction([store, "queue"], "readwrite");
      tx.objectStore(store).put(row);
      tx.objectStore("queue").put({
        id: `${kind}:${row.id}`,
        kind,
        record_id: row.id,
        queued_at: new Date().toISOString()
      });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    });
  }

  removeQueue(id) {
    return this.write("queue", { id, _deleted: true }).then(() =>
      new Promise((resolve, reject) => {
        const tx = this.db.transaction("queue", "readwrite");
        tx.objectStore("queue").delete(id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      })
    );
  }

  deleteProfileRecords(userId) {
    return new Promise((resolve, reject) => {
      const stores = ["events", "games", "timers"];
      const tx = this.db.transaction([...stores, "queue"], "readwrite");
      for (const name of stores) {
        const store = tx.objectStore(name);
        const req = store.getAll();
        req.onsuccess = () => req.result
          .filter((row) => row.user_id === userId)
          .forEach((row) => store.delete(row.id));
      }
      const q = tx.objectStore("queue");
      const queueReq = q.getAll();
      queueReq.onsuccess = () => {
        queueReq.result
          .filter((item) => item.kind && item.record_id)
          .forEach((item) => q.delete(item.id));
      };
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }

  deleteGuestRecords() {
    return new Promise((resolve, reject) => {
      const stores = ["events", "games", "timers"];
      const tx = this.db.transaction([...stores, "queue"], "readwrite");
      for (const name of stores) {
        const store = tx.objectStore(name);
        const req = store.getAll();
        req.onsuccess = () => req.result
          .filter((row) => !row.user_id)
          .forEach((row) => store.delete(row.id));
      }
      const q = tx.objectStore("queue");
      const queueReq = q.getAll();
      queueReq.onsuccess = () => queueReq.result
        .filter((item) => item.kind && item.record_id)
        .forEach((item) => q.delete(item.id));
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  }
}

const db = new LocalDB();
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";
const cloudConfigured = Boolean(supabaseUrl && supabaseAnonKey);
const supabase = cloudConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
    })
  : null;

const state = {
  ready: false,
  page: "home",
  lang: "en",
  theme: "system",
  prefs: { ...DEFAULT_PREFS },
  timer: null,
  user: null,
  profileKey: "guest",
  events: [],
  games: [],
  timerSessions: [],
  chantSessionId: uuid(),
  game: null,
  fullscreen: false,
  syncStatus: "local",
  syncBusy: false,
  mergeOnLogin: false,
  authMode: "login"
};

let toastHost;
let timerPulse = null;
let syncDebounce = null;
let bubbleInterval = null;
let bubbleFieldRef = null;
let snakeRAF = null;
let snakeCanvasRef = null;
let snakeAccumulator = 0;
let snakeLastFrame = 0;
let swipeStart = null;
let installPrompt = null;

function locale() { return state.lang === "hi" ? "hi-IN" : "en-US"; }
function profileKey(user = state.user) { return user?.id || "guest"; }
function prefsKey() { return `prefs:${state.profileKey}`; }
function timerKey() { return `timer:${state.profileKey}`; }
function sessionKey() { return `chant-session:${state.profileKey}`; }
function currentMantra() {
  return MANTRAS.find((m) => m.id === state.prefs.mantra) || MANTRAS[0];
}
function currentTheme() {
  if (state.prefs.theme !== "system") return state.prefs.theme;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}
function formatNumber(value) {
  return Number(value || 0).toLocaleString(locale());
}
function formatDuration(milliseconds) {
  const seconds = Math.max(0, Math.floor((milliseconds || 0) / 1000));
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return h ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}
function dateKey(dateValue, timezone = state.prefs.timezone) {
  const date = new Date(dateValue);
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const part = (type) => parts.find((p) => p.type === type)?.value || "00";
  return `${part("year")}-${part("month")}-${part("day")}`;
}
function dateOffsetKey(offset) {
  const today = dateKey(Date.now());
  const [year, month, day] = today.split("-").map(Number);
  const d = new Date(Date.UTC(year, month - 1, day - offset, 12));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`;
}
function formatDate(value, options = { dateStyle: "medium" }) {
  return new Intl.DateTimeFormat(locale(), { ...options, timeZone: state.prefs.timezone })
    .format(new Date(value));
}
function getTimerElapsed() {
  const timer = state.timer;
  if (!timer) return 0;
  return timer.status === "running" && timer.lastActiveAt
    ? timer.elapsedMs + Math.max(0, Date.now() - timer.lastActiveAt)
    : timer.elapsedMs;
}
function stats() {
  const todayKey = dateKey(Date.now());
  const today = state.events.filter((event) => dateKey(event.created_at) === todayKey).length;
  const total = state.events.length;
  const target = Math.max(0, Number(state.prefs.target) || 0);
  const loggedTime = state.timerSessions.reduce((sum, item) => sum + (Number(item.duration_ms) || 0), 0);
  const activeTime = loggedTime + getTimerElapsed();
  const byDay = new Map();
  for (const event of state.events) {
    const key = dateKey(event.created_at);
    byDay.set(key, (byDay.get(key) || 0) + 1);
  }
  const week = Array.from({ length: 7 }, (_, index) => {
    const offset = 6 - index;
    const key = dateOffsetKey(offset);
    const atNoon = new Date(`${key}T12:00:00Z`);
    return {
      key,
      label: new Intl.DateTimeFormat(locale(), { weekday: "short", timeZone: "UTC" }).format(atNoon),
      count: byDay.get(key) || 0
    };
  });
  return {
    today, total, malas: Math.floor(total / MALASIZE), malaProgress: total % MALASIZE,
    target, remaining: Math.max(0, target - today),
    percent: target ? Math.min(100, Math.round(today / target * 100)) : 0,
    activeTime, week
  };
}
function isCloudOwner(record) {
  return state.user ? record.user_id === state.user.id : !record.user_id;
}
function toast(message) {
  if (!toastHost) return;
  const node = document.createElement("div");
  node.className = "toast";
  node.setAttribute("role", "status");
  node.textContent = message;
  toastHost.append(node);
  setTimeout(() => node.remove(), 3600);
}
function setSyncBadge() {
  const badge = document.querySelector("#syncBadge");
  if (!badge) return;
  let text = t("syncLocal");
  if (!navigator.onLine) text = t("offline");
  else if (state.syncStatus === "busy") text = t("syncing");
  else if (state.syncStatus === "error") text = t("syncError");
  else if (state.user && cloudConfigured && state.syncStatus === "ok") text = t("synced");
  else if (state.user && cloudConfigured) text = t("syncPending");
  badge.textContent = text;
  badge.dataset.status = state.syncStatus;
}
function defaultTimer() {
  return {
    mode: "up", status: "idle", durationMs: (Number(state.prefs.countdownMinutes) || 15) * 60000,
    elapsedMs: 0, lastActiveAt: null, startedAt: null, recordId: null
  };
}
function setPage(page) {
  const allowed = new Set(["home", "chant", "stats", "games", "play", "settings",
    "profile", "auth", "data", "about", "contact", "privacy", "terms", "help"]);
  return allowed.has(page) ? page : "home";
}
function navigate(page) {
  page = setPage(page);
  if (state.page === "play" && page !== "play") abandonGame();
  const hash = `#${page}`;
  if (location.hash === hash) {
    state.page = page;
    render();
  } else location.hash = hash;
}
function pageFromHash() {
  return setPage((location.hash || "#home").slice(1).split("?")[0]);
}

function renderHeader() {
  const active = (page) => state.page === page ? "active" : "";
  const menuItems = `
    <a href="#profile" data-nav="profile">${t("profile")}</a>
    <a href="#settings" data-nav="settings">${t("settings")}</a>
    <a href="#stats" data-nav="stats">${t("stats")}</a>
    <a href="#data" data-nav="data">${t("data")}</a>
    <a href="#about" data-nav="about">${t("about")}</a>
    <a href="#contact" data-nav="contact">${t("contact")}</a>
    <a href="#help" data-nav="help">${t("help")}</a>
    <a href="#privacy" data-nav="privacy">${t("privacy")}</a>
    <a href="#terms" data-nav="terms">${t("terms")}</a>
    ${state.user
      ? `<button class="menu-logout" data-action="logout">${t("logout")}</button>`
      : `<a href="#auth" data-nav="auth">${t("login")}</a>`}`;
  return `
    <header class="site-header">
      <div class="header-main">
        <a class="brand" href="#home" data-nav="home" aria-label="${t("app")}">
          <span class="brand-mark" aria-hidden="true">ॐ</span>
          <span><strong>${t("app")}</strong><small>${t("tagline")}</small></span>
        </a>
        <div class="header-controls">
          <label class="mantra-picker">
            <span>${t("mantra")}</span>
            <select id="mantraSelect" aria-label="${t("mantra")}">
              ${MANTRAS.map((m) => `<option value="${m.id}" ${state.prefs.mantra === m.id ? "selected" : ""}>
                ${esc(state.lang === "hi" ? m.text : `${m.en} · ${m.text}`)}
              </option>`).join("")}
            </select>
          </label>
          <button class="icon-button" data-action="toggle-language" aria-label="${t("language")}" title="${t("language")}">
            ${state.lang === "hi" ? "हिंदी" : "EN"}
          </button>
          <button class="icon-button theme-button" data-action="toggle-theme" aria-label="${t("theme")}: ${t(currentTheme() === "dark" ? "night" : "day")}" title="${t("theme")}">
            ${currentTheme() === "dark" ? "☾" : "☀"}
          </button>
          <details class="more-menu">
            <summary aria-label="${t("more")}" title="${t("more")}">•••</summary>
            <div class="menu-panel">${menuItems}</div>
          </details>
        </div>
      </div>
      <nav class="main-nav" aria-label="${t("app")}">
        <a class="${active("home")}" href="#home" data-nav="home">${t("home")}</a>
        <a class="${active("chant")}" href="#chant" data-nav="chant">${t("chant")}</a>
        <a class="${active("stats")}" href="#stats" data-nav="stats">${t("stats")}</a>
        <a class="${active("games")}" href="#games" data-nav="games">${t("games")}</a>
        <a class="${active("settings")}" href="#settings" data-nav="settings">${t("settings")}</a>
        <span class="nav-account">${state.user ? esc(state.user.email || t("account")) : t("guest")}</span>
      </nav>
      <div id="syncBadge" class="sync-badge" role="status"></div>
    </header>`;
}

function renderStatsStrip(s) {
  return `
    <section class="stat-strip" aria-label="${t("stats")}">
      <article class="mini-stat"><span>${t("today")}</span><strong>${formatNumber(s.today)}</strong><small>${t("count")}</small></article>
      <article class="mini-stat"><span>${t("malas")}</span><strong>${formatNumber(s.malas)}</strong><small>${formatNumber(s.malaProgress)} / 108</small></article>
      <article class="mini-stat"><span>${t("total")}</span><strong>${formatNumber(s.total)}</strong><small>${t("count")}</small></article>
      <article class="mini-stat"><span>${t("elapsed")}</span><strong>${formatDuration(s.activeTime)}</strong><small>${t("timer")}</small></article>
    </section>`;
}

function renderTimer() {
  const timer = state.timer || defaultTimer();
  const elapsed = getTimerElapsed();
  const shown = timer.mode === "down"
    ? Math.max(0, (timer.durationMs || 0) - elapsed)
    : elapsed;
  const running = timer.status === "running";
  const paused = timer.status === "paused";
  const complete = timer.status === "complete";
  const downProgress = timer.mode === "down" && timer.durationMs
    ? Math.min(100, Math.round(elapsed / timer.durationMs * 100))
    : 0;
  return `
    <section class="card timer-card">
      <div class="section-heading">
        <div><p class="eyebrow">${t("timer")}</p><h3>${t("timer")}</h3></div>
        <span class="timer-status">${complete ? t("timerDone") : paused ? t("gamePause") : running ? "●" : ""}</span>
      </div>
      <div class="timer-modes" role="group" aria-label="${t("timer")}">
        <button class="${timer.mode === "up" ? "selected" : ""}" data-action="timer-mode" data-mode="up" ${running || paused ? "disabled" : ""}>${t("countUp")}</button>
        <button class="${timer.mode === "down" ? "selected" : ""}" data-action="timer-mode" data-mode="down" ${running || paused ? "disabled" : ""}>${t("countdown")}</button>
      </div>
      ${timer.mode === "down" ? `
        <label class="duration-field">${t("minutes")}
          <input id="timerMinutes" type="number" min="1" max="720" value="${Math.max(1, Math.round((timer.durationMs || 900000) / 60000))}" ${running || paused ? "disabled" : ""}>
        </label>` : ""}
      <div class="timer-readout" id="timerValue" aria-live="polite">${formatDuration(shown)}</div>
      ${timer.mode === "down" ? `<div class="progress-track"><span id="timerProgress" style="width:${downProgress}%"></span></div>` : ""}
      <div class="timer-actions">
        ${running
          ? `<button class="button secondary" data-action="timer-pause">${t("pause")}</button>`
          : paused
            ? `<button class="button primary" data-action="timer-resume">${t("resume")}</button>`
            : `<button class="button primary" data-action="timer-start">${t("start")}</button>`}
        ${(running || paused) ? `<button class="button secondary" data-action="timer-finish">${t("finish")}</button>` : ""}
        <button class="button quiet" data-action="timer-reset">${t("reset")}</button>
      </div>
    </section>`;
}

function renderMala(total) {
  const progress = total === 0 ? 0 : (total % MALASIZE === 0 ? MALASIZE : total % MALASIZE);
  const beads = Array.from({ length: MALASIZE }, (_, i) =>
    `<span class="bead ${i < progress ? "active" : ""}" style="--a:${i * 360 / MALASIZE}deg" aria-hidden="true"></span>`
  ).join("");
  return `
    <div class="mala-ring" role="img" aria-label="${formatNumber(progress)} ${t("currentMala")} / 108">
      ${beads}
      <div class="mala-center">
        <span class="mala-mantra">${esc(currentMantra().text)}</span>
        <strong class="chant-total">${formatNumber(total)}</strong>
        <span>${t("count")}</span>
        <small>${formatNumber(Math.floor(total / MALASIZE))} ${t("malas")}</small>
      </div>
    </div>`;
}

function renderHome() {
  const s = stats();
  const recent = [...state.events].sort((a, b) => b.created_at.localeCompare(a.created_at)).slice(0, 5);
  return `
    <div class="page-wrap">
      <section class="welcome-panel">
        <div class="welcome-copy">
          <p class="eyebrow">${t("app")}</p>
          <h1>${t("welcome")}</h1>
          <p>${t("welcomeSub")}</p>
          <p class="hero-mantra">${esc(currentMantra().text)}</p>
          <div class="hero-actions">
            <a class="button primary" href="#chant" data-nav="chant">${t("startChant")}</a>
            <a class="button secondary" href="#games" data-nav="games">${t("gamesTitle")}</a>
          </div>
        </div>
        <div class="welcome-mark" aria-hidden="true"><span>ॐ</span><i></i><i></i><i></i></div>
      </section>

      <section class="dashboard-grid">
        <article class="card daily-card">
          <div class="section-heading"><div><p class="eyebrow">${t("progress")}</p><h2>${t("today")}</h2></div>
            <span class="today-count">${formatNumber(s.today)}</span></div>
          ${s.target ? `
            <div class="progress-track large"><span style="width:${s.percent}%"></span></div>
            <div class="progress-copy"><span>${s.percent}%</span><span>${formatNumber(s.remaining)} ${t("remaining")}</span></div>
            <p class="subtle">${t("target")}: ${formatNumber(s.target)}</p>
          ` : `<p class="subtle">${t("noTarget")}</p>`}
          <a class="text-link" href="#settings" data-nav="settings">${t("settings")} →</a>
        </article>
        <article class="card lifetime-card">
          <p class="eyebrow">${t("total")}</p>
          <strong class="lifetime-number">${formatNumber(s.total)}</strong>
          <div class="lifetime-foot"><span>${formatNumber(s.malas)} ${t("malas")}</span><span>${formatNumber(s.malaProgress)} / 108</span></div>
          <a class="text-link" href="#stats" data-nav="stats">${t("stats")} →</a>
        </article>
      </section>

      <section class="dashboard-grid lower-grid">
        ${renderTimer()}
        <article class="card recent-card">
          <div class="section-heading"><div><p class="eyebrow">${t("recent")}</p><h3>${t("recent")}</h3></div>
            <a class="text-link" href="#stats" data-nav="stats">${t("stats")} →</a></div>
          ${recent.length ? `<ul class="recent-list">${recent.map((event) => `
            <li><span class="recent-dot"></span><span>${esc(MANTRAS.find((m) => m.id === event.mantra)?.text || event.mantra)}</span>
              <time>${new Intl.DateTimeFormat(locale(), { hour: "numeric", minute: "2-digit", timeZone: state.prefs.timezone }).format(new Date(event.created_at))}</time></li>
          `).join("")}</ul>` : `<p class="empty-state">${t("noHistory")}</p>`}
        </article>
      </section>
      ${renderStatsStrip(s)}
    </div>`;
}

function renderChant() {
  const s = stats();
  return `
    <div class="page-wrap chant-page">
      <div class="chant-topline">
        <div><p class="eyebrow">${t("chant")}</p><h1>${esc(currentMantra().text)}</h1></div>
        <button class="button secondary fullscreen-button" data-action="fullscreen">${t("fullscreen")}</button>
      </div>
      <section class="chant-stage" id="chantView">
        <button class="button secondary fullscreen-back" data-action="fullscreen-back" ${state.fullscreen ? "" : "hidden"}>${t("fullscreenBack")}</button>
        <div class="chant-hit-area" data-chant-area tabindex="0" role="group" aria-label="${t("tapHint")}">
          <p class="tap-hint">${t("tapHint")}</p>
          ${renderMala(s.total)}
          <button id="tapCount" class="button count-button" data-action="chant" aria-label="${t("tapCount")}">
            <span class="count-button-mark" aria-hidden="true">ॐ</span>${t("tapCount")}
          </button>
          <p class="mala-caption">${formatNumber(s.malas)} ${t("malas")} · ${formatNumber(s.malaProgress)} / 108</p>
        </div>
      </section>
      ${renderStatsStrip(s)}
      <div class="chant-lower-grid">
        ${renderTimer()}
        <article class="card target-card">
          <p class="eyebrow">${t("progress")}</p>
          <h3>${t("today")}</h3>
          <strong>${formatNumber(s.today)}${s.target ? ` / ${formatNumber(s.target)}` : ""}</strong>
          ${s.target ? `<div class="progress-track"><span style="width:${s.percent}%"></span></div><p>${formatNumber(s.remaining)} ${t("remaining")}</p>` : `<p>${t("noTarget")}</p>`}
        </article>
      </div>
    </div>`;
}

function renderStats() {
  const s = stats();
  const max = Math.max(1, ...s.week.map((d) => d.count));
  const longest = Math.max(0, ...state.timerSessions.map((x) => Number(x.duration_ms) || 0));
  const history = (state.prefs.targetHistory || []).slice(-6).reverse();
  const games = [...state.games].sort((a, b) => (b.started_at || "").localeCompare(a.started_at || "")).slice(0, 8);
  return `
    <div class="page-wrap">
      <section class="page-intro"><p class="eyebrow">${t("stats")}</p><h1>${t("stats")}</h1></section>
      ${renderStatsStrip(s)}
      <section class="dashboard-grid stats-main-grid">
        <article class="card">
          <div class="section-heading"><div><p class="eyebrow">${t("progress")}</p><h2>${t("today")}</h2></div><strong>${formatNumber(s.percent)}%</strong></div>
          ${s.target ? `<div class="progress-track large"><span style="width:${s.percent}%"></span></div><p>${formatNumber(s.today)} / ${formatNumber(s.target)} · ${formatNumber(s.remaining)} ${t("remaining")}</p>` : `<p>${t("noTarget")}</p>`}
        </article>
        <article class="card">
          <p class="eyebrow">${t("currentMala")}</p><h2>${formatNumber(s.malaProgress)} / 108</h2>
          <div class="progress-track"><span style="width:${Math.round(s.malaProgress / 108 * 100)}%"></span></div>
          <p>${formatNumber(s.malas)} ${t("malas")}</p>
        </article>
      </section>
      <article class="card chart-card">
        <div class="section-heading"><div><p class="eyebrow">${t("weekly")}</p><h2>${t("weekly")}</h2></div></div>
        <div class="week-chart" role="img" aria-label="${t("weekly")}">
          ${s.week.map((day) => `
            <div class="chart-column" title="${esc(day.label)}: ${formatNumber(day.count)} ${t("chartCount")}">
              <span class="chart-value">${day.count ? formatNumber(day.count) : ""}</span>
              <div class="chart-bar-wrap"><span class="chart-bar" style="height:${Math.max(day.count ? 7 : 0, day.count / max * 100)}%"></span></div>
              <span class="chart-label">${esc(day.label)}</span>
            </div>`).join("")}
        </div>
      </article>
      <section class="dashboard-grid">
        <article class="card">
          <p class="eyebrow">${t("elapsed")}</p><h2>${formatDuration(s.activeTime)}</h2>
          <div class="detail-row"><span>${t("sessions")}</span><strong>${formatNumber(state.timerSessions.length)}</strong></div>
          <div class="detail-row"><span>${t("longest")}</span><strong>${formatDuration(longest)}</strong></div>
        </article>
        <article class="card">
          <p class="eyebrow">${t("targetHistory")}</p><h2>${t("target")}</h2>
          ${history.length ? `<ul class="plain-list">${history.map((item) =>
            `<li>${formatNumber(item.target)} · ${esc(formatDate(item.changed_at))}</li>`
          ).join("")}</ul>` : `<p class="empty-state">${t("noTarget")}</p>`}
        </article>
      </section>
      <article class="card">
        <div class="section-heading"><div><p class="eyebrow">${t("games")}</p><h2>${t("gamesTitle")}</h2></div></div>
        <p class="subtle">${t("scoreSeparate")}</p>
        ${games.length ? `<ul class="plain-list game-history">${games.map((item) => `
          <li><span>${item.game === "bubble" ? t("bubbleTitle") : t("snakeTitle")}</span>
            <strong>${formatNumber(item.score)} · ${t("score")}</strong>
            <time>${formatDate(item.started_at)}</time></li>`).join("")}</ul>` : `<p class="empty-state">${t("noGames")}</p>`}
      </article>
    </div>`;
}

function renderGames() {
  return `
    <div class="page-wrap">
      <section class="page-intro"><p class="eyebrow">${t("games")}</p><h1>${t("gamesTitle")}</h1><p>${t("gamesSub")}</p></section>
      <div class="game-cards">
        <article class="card game-card bubble-card">
          <span class="game-emblem" aria-hidden="true">ॐ</span>
          <p class="eyebrow">01</p><h2>${t("bubbleTitle")}</h2><p>${t("bubbleDesc")}</p>
          <button class="button primary" data-action="start-game" data-game="bubble">${t("play")}</button>
        </article>
        <article class="card game-card snake-card">
          <span class="game-emblem" aria-hidden="true">〰</span>
          <p class="eyebrow">02</p><h2>${t("snakeTitle")}</h2><p>${t("snakeDesc")}</p>
          <button class="button primary" data-action="start-game" data-game="snake">${t("play")}</button>
        </article>
      </div>
      <p class="separation-note">${t("scoreSeparate")}</p>
    </div>`;
}

function bestScore(kind) {
  const scores = state.games.filter((g) => g.game === kind).map((g) => Number(g.score) || 0);
  if (state.game?.kind === kind) scores.push(state.game.score);
  return Math.max(0, ...scores);
}

function renderPlay() {
  const game = state.game;
  if (!game) return renderGames();
  const isBubble = game.kind === "bubble";
  const best = bestScore(game.kind);
  const paused = game.paused;
  const receipt = game.over ? `
    <div class="game-overlay">
      <article class="game-receipt" role="status">
        <p class="eyebrow">${isBubble && game.record.result === "complete" ? t("roundComplete") : t("gameOver")}</p>
        <h2>${isBubble && game.record.result === "complete" ? t("roundComplete") : t("gameOver")}</h2>
        <div class="receipt-score"><strong>${formatNumber(game.score)}</strong><span>${isBubble ? t("score") : t("collected")}</span></div>
        <p>${t("best")}: <strong>${formatNumber(best)}</strong></p>
        <p class="subtle">${t("scoreSeparate")}</p>
        <div class="receipt-actions">
          ${!isBubble ? `<a class="button primary" href="#chant" data-nav="chant">${t("continueChant")}</a>` : ""}
          <button class="button primary" data-action="restart-game">${t("restart")}</button>
          <a class="button secondary" href="#games" data-nav="games">${t("gamesTitle")}</a>
          ${isBubble ? `<a class="text-link" href="#chant" data-nav="chant">${t("continueChant")}</a>` : ""}
        </div>
      </article>
    </div>` : "";
  return `
    <div class="page-wrap play-page">
      <div class="play-heading">
        <div><p class="eyebrow">${isBubble ? t("bubbleTitle") : t("snakeTitle")}</p>
          <h1>${esc(currentMantra().text)}</h1></div>
        <a class="button quiet" href="#games" data-nav="games">${t("exitGame")}</a>
      </div>
      <div class="game-toolbar card">
        <span>${t("score")}: <strong id="gameScore">${formatNumber(game.score)}</strong></span>
        <span>${t("best")}: <strong id="gameBest">${formatNumber(best)}</strong></span>
        <div class="toolbar-actions">
          ${game.over ? "" : `<button class="button secondary" data-action="pause-game">${paused ? t("resumeGame") : t("pause")}</button>`}
          <button class="button quiet" data-action="restart-game">${t("restart")}</button>
        </div>
      </div>
      ${isBubble ? `
        <p class="game-instructions">${t("instructionsBubble")}</p>
        <div class="bubble-field-wrap">
          <div class="bubble-field ${paused ? "paused" : ""}" id="bubbleField" aria-label="${t("bubbleTitle")}">
            ${game.over ? receipt : ""}
            ${paused && !game.over ? `<div class="pause-overlay">${t("gamePause")}</div>` : ""}
          </div>
        </div>` : `
        <p class="game-instructions">${t("instructionsSnake")}</p>
        <div class="snake-wrap">
          <div class="snake-board">
            <canvas id="snakeCanvas" width="480" height="480" aria-label="${t("snakeTitle")}"></canvas>
            <div class="food-pill" id="snakeFood" aria-label="${esc(currentMantra().text)}">${esc(currentMantra().text)}</div>
            ${game.over ? receipt : ""}
            ${paused && !game.over ? `<div class="pause-overlay">${t("gamePause")}</div>` : ""}
          </div>
        </div>
        <div class="direction-pad" aria-label="${t("instructionsSnake")}">
          <button data-action="snake-dir" data-dir="up" aria-label="${t("up")}">↑</button>
          <div><button data-action="snake-dir" data-dir="left" aria-label="${t("left")}">←</button>
            <button data-action="snake-dir" data-dir="down" aria-label="${t("down")}">↓</button>
            <button data-action="snake-dir" data-dir="right" aria-label="${t("right")}">→</button></div>
        </div>`}
    </div>`;
}

function renderSettings() {
  const prefs = state.prefs;
  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("settings")}</p><h1>${t("settings")}</h1></section>
      <form id="settingsForm" class="card form-card">
        <label>${t("target")}
          <input name="target" type="number" min="0" max="10000000" step="1" value="${Number(prefs.target) || 0}">
        </label>
        <p class="field-hint">${t("noTarget")}</p>
        <label>${t("timezone")}
          <input name="timezone" type="text" maxlength="80" value="${esc(prefs.timezone)}" autocomplete="off">
        </label>
        <label>${t("minutes")}
          <input name="countdownMinutes" type="number" min="1" max="720" value="${Number(prefs.countdownMinutes) || 15}">
        </label>
        <button class="button primary" type="submit">${t("save")}</button>
      </form>
      <article class="card">
        <div class="section-heading"><div><p class="eyebrow">${t("theme")}</p><h2>${t("theme")}</h2></div></div>
        <div class="settings-options">
          <button class="button secondary" data-action="set-theme" data-theme="light">${t("day")}</button>
          <button class="button secondary" data-action="set-theme" data-theme="dark">${t("night")}</button>
          <button class="button quiet" data-action="set-theme" data-theme="system">${t("system")}</button>
        </div>
      </article>
      <article class="card install-card">
        <div><p class="eyebrow">PWA</p><h2>${t("install")}</h2><p>${t("installHelp")}</p></div>
        <button class="button secondary" data-action="install">${t("install")}</button>
      </article>
      <article class="card">
        <p class="eyebrow">${t("account")}</p><h2>${state.user ? esc(state.user.email || t("account")) : t("guest")}</h2>
        <p>${cloudConfigured ? t("cloudReady") : t("cloudMissing")}</p>
        ${state.user
          ? `<a class="button secondary" href="#profile" data-nav="profile">${t("profile")}</a>`
          : `<a class="button secondary" href="#auth" data-nav="auth">${t("login")}</a>`}
      </article>
    </div>`;
}

function renderProfile() {
  if (!state.user) return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("profile")}</p><h1>${t("guest")}</h1></section>
      <article class="card"><p>${t("guestInfo")}</p><p>${t("accountLocal")}</p>
        <a class="button primary" href="#auth" data-nav="auth">${t("login")}</a></article>
    </div>`;
  const displayName = state.user.user_metadata?.display_name || state.user.email || t("account");
  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("profile")}</p><h1>${t("profile")}</h1></section>
      <article class="card profile-card"><div class="avatar">${esc(displayName.slice(0, 1).toUpperCase())}</div>
        <div><h2>${esc(displayName)}</h2><p>${esc(state.user.email || "")}</p><p class="subtle">${t("synced")}</p></div></article>
      <article class="card danger-card"><h2>${t("deleteAccount")}</h2>
        <p>${t("deleteConfirm")}</p><button class="button danger" data-action="delete-account">${t("deleteAccount")}</button></article>
    </div>`;
}

function renderAuth() {
  const mode = state.authMode;
  const title = mode === "signup" ? t("signUp") : mode === "forgot" ? t("forgot")
    : mode === "update" ? t("updatePassword") : t("signIn");
  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("account")}</p><h1>${title}</h1></section>
      <article class="card auth-card">
        ${!cloudConfigured ? `<p class="notice">${t("cloudSetup")}</p>` : ""}
        <form id="authForm" data-mode="${esc(mode)}">
          ${mode === "signup" ? `<label>${t("name")}<input name="displayName" maxlength="80" autocomplete="name"></label>` : ""}
          ${mode !== "update" ? `<label>${t("email")}<input name="email" type="email" maxlength="254" required autocomplete="email"></label>` : ""}
          ${mode !== "forgot" ? `<label>${t("password")}<input name="password" type="password" minlength="8" required autocomplete="${mode === "signup" ? "new-password" : "current-password"}"></label>` : ""}
          ${mode === "login" ? `<label class="check-row"><input name="merge" type="checkbox" checked><span>${t("merge")}</span></label><p class="field-hint">${t("loginMergeInfo")}</p>` : ""}
          <button class="button primary full-width" type="submit" ${cloudConfigured ? "" : "disabled"}>${mode === "signup" ? t("signUp") : mode === "forgot" ? t("sendReset") : mode === "update" ? t("updatePassword") : t("signIn")}</button>
        </form>
        <div class="auth-links">
          ${mode === "login" ? `<button class="text-link" data-action="auth-mode" data-mode="signup">${t("signUp")}</button>
            <button class="text-link" data-action="auth-mode" data-mode="forgot">${t("forgot")}</button>` : ""}
          ${mode !== "login" ? `<button class="text-link" data-action="auth-mode" data-mode="login">${t("signIn")}</button>` : ""}
        </div>
        <a class="button quiet" href="#home" data-nav="home">${t("continueGuest")}</a>
      </article>
    </div>`;
}

function renderData() {
  return `
    <div class="page-wrap narrow-page">
      <section class="page-intro"><p class="eyebrow">${t("data")}</p><h1>${t("data")}</h1></section>
      <article class="card"><p>${state.user ? t("syncPending") : t("guestInfo")}</p>
        <p class="subtle">${t("privacyText")}</p>
        <button class="button primary" data-action="export">${t("export")}</button>
        ${state.user
          ? `<button class="button danger" data-action="delete-account">${t("deleteAccount")}</button>`
          : `<button class="button danger" data-action="clear-guest">${t("clearGuest")}</button>`}
      </article>
      <article class="card"><p class="eyebrow">${t("account")}</p>
        <p>${cloudConfigured ? t("cloudReady") : t("cloudMissing")}</p>
        ${state.user ? `<button class="button secondary" data-action="sync-now">${t("syncing").replace("…", "")}</button>` : ""}
      </article>
    </div>`;
}

function renderSimplePage(page) {
  const content = {
    about: `<p>${t("aboutText")}</p><p>${t("aboutDetail")}</p>
      <ul class="plain-list"><li>108-bead mala and daily target</li><li>Offline-first local chanting</li><li>${t("bubbleTitle")} · ${t("snakeTitle")}</li></ul>`,
    contact: `<p>${t("creator")}: <strong>Dinesh Suthar</strong></p>
      <div class="contact-links">
        <a class="button secondary" href="https://www.instagram.com/dk_suthar_004/" target="_blank" rel="noopener noreferrer">${t("instagram")} · @dk_suthar_004 ↗</a>
        <a class="button secondary" href="https://www.youtube.com/@dk_suthar_004" target="_blank" rel="noopener noreferrer">${t("youtube")} · @dk_suthar_004 ↗</a>
      </div>`,
    privacy: `<p>${t("privacyText")}</p>`,
    terms: `<p>${t("termsText")}</p>`,
    help: `<p>${t("helpText")}</p>`
  };
  const titles = {
    about: t("about"), contact: t("contact"), privacy: t("titlePrivacy"),
    terms: t("titleTerms"), help: t("titleHelp")
  };
  return `<div class="page-wrap narrow-page"><section class="page-intro">
    <p class="eyebrow">${t("app")}</p><h1>${titles[page] || t("app")}</h1></section>
    <article class="card prose">${content[page] || ""}</article></div>`;
}

function renderFooter() {
  return `<footer class="site-footer">
    <span>© ${new Date().getFullYear()} ${t("app")}</span>
    <span>${t("creator")}: <a href="#contact" data-nav="contact">Dinesh Suthar</a></span>
    <span><a href="#privacy" data-nav="privacy">${t("privacy")}</a> · <a href="#terms" data-nav="terms">${t("terms")}</a></span>
  </footer>`;
}

function render() {
  if (!state.ready) return;
  state.page = setPage(state.page);
  if (state.page === "play" && !state.game) state.page = "games";
  state.lang = state.prefs.language === "hi" ? "hi" : "en";
  state.theme = currentTheme();
  document.documentElement.lang = state.lang;
  document.body.dataset.theme = state.theme;

  let view = "";
  if (state.page === "home") view = renderHome();
  else if (state.page === "chant") view = renderChant();
  else if (state.page === "stats") view = renderStats();
  else if (state.page === "games") view = renderGames();
  else if (state.page === "play") view = renderPlay();
  else if (state.page === "settings") view = renderSettings();
  else if (state.page === "profile") view = renderProfile();
  else if (state.page === "auth") view = renderAuth();
  else if (state.page === "data") view = renderData();
  else view = renderSimplePage(state.page);

  root.innerHTML = `${renderHeader()}<main id="mainContent">${view}</main>${renderFooter()}`;
  setSyncBadge();
  mountGame();
}

function savePrefs(patch, rerender = true) {
  state.prefs = {
    ...state.prefs, ...patch, updatedAt: new Date().toISOString()
  };
  state.lang = state.prefs.language;
  db.setMeta(prefsKey(), state.prefs)
    .then(() => scheduleSync())
    .catch(() => toast(t("storageError")));
  if (rerender) render();
}

function refreshActiveData() {
  return Promise.all([
    db.all("events"), db.all("games"), db.all("timers"),
    db.meta(timerKey(), null), db.meta(sessionKey(), null)
  ]).then(([events, games, timers, timer, session]) => {
    state.events = events.filter(isCloudOwner).sort((a, b) => a.created_at.localeCompare(b.created_at));
    state.games = games.filter(isCloudOwner).sort((a, b) => (a.started_at || "").localeCompare(b.started_at || ""));
    state.timerSessions = timers.filter(isCloudOwner);
    state.timer = timer || defaultTimer();
    state.chantSessionId = session || uuid();
  });
}

async function migrateGuestRecords(userId) {
  for (const [store, kind] of [["events", "event"], ["games", "game"], ["timers", "timer"]]) {
    const rows = await db.all(store);
    for (const row of rows.filter((item) => !item.user_id)) {
      row.user_id = userId;
      await db.saveQueued(store, row, kind);
    }
  }
}

async function activateUser(user, merge = false) {
  const newId = user?.id || null;
  if ((state.user?.id || null) === newId && state.ready) return;
  state.user = user || null;
  state.profileKey = profileKey(user);
  if (user && merge) {
    try { await migrateGuestRecords(user.id); }
    catch { toast(t("storageError")); }
  }
  const loadedPrefs = await db.meta(prefsKey(), null);
  state.prefs = { ...DEFAULT_PREFS, ...(loadedPrefs || {}) };
  const loadedTimer = await db.meta(timerKey(), null);
  state.timer = loadedTimer || defaultTimer();
  state.chantSessionId = await db.meta(sessionKey(), uuid());
  state.ready = true;
  await refreshActiveData();
  render();

  if (user && supabase) {
    scheduleSync(200);
    if (state.page === "auth") navigate("home");
  } else {
    state.syncStatus = "local";
    setSyncBadge();
  }
}

function scheduleSync(delay = 1500) {
  clearTimeout(syncDebounce);
  syncDebounce = setTimeout(() => syncNow(), delay);
  if (state.user && cloudConfigured) {
    state.syncStatus = navigator.onLine ? "pending" : "offline";
    setSyncBadge();
  }
}

function cloudRow(kind, row, userId) {
  if (kind === "event") {
    return {
      id: row.id, user_id: userId, mantra: row.mantra, created_at: row.created_at,
      timezone: row.timezone, local_date: row.local_date, session_id: row.session_id
    };
  }
  if (kind === "game") {
    return {
      id: row.id, user_id: userId, game: row.game, score: row.score,
      mantra: row.mantra, started_at: row.started_at, ended_at: row.ended_at || null,
      duration_ms: row.duration_ms || 0, result: row.result || null
    };
  }
  return {
    id: row.id, user_id: userId, mode: row.mode, duration_ms: row.duration_ms,
    started_at: row.started_at, ended_at: row.ended_at, result: row.result || null
  };
}

async function syncTable(kind, store, table, userId) {
  const rows = (await db.all(store)).filter((row) => row.user_id === userId);
  for (let i = 0; i < rows.length; i += 200) {
    const payload = rows.slice(i, i + 200).map((row) => cloudRow(kind, row, userId));
    const { error } = await supabase.from(table).upsert(payload, { onConflict: "id" });
    if (error) throw error;
  }

  let start = 0;
  while (true) {
    const { data, error } = await supabase.from(table)
      .select("*").eq("user_id", userId).order("id", { ascending: true })
      .range(start, start + 499);
    if (error) throw error;
    for (const row of data || []) await db.write(store, row);
    if (!data || data.length < 500) break;
    start += 500;
  }

  const queue = await db.all("queue");
  for (const item of queue.filter((q) => q.kind === kind)) {
    const local = await db.get(store, item.record_id);
    if (local?.user_id === userId) {
      const tx = db.db.transaction("queue", "readwrite");
      tx.objectStore("queue").delete(item.id);
    }
  }
}

async function syncSettings(userId) {
  const { data: remote, error } = await supabase.from("user_settings")
    .select("*").eq("user_id", userId).maybeSingle();
  if (error) throw error;
  const localTime = Date.parse(state.prefs.updatedAt || 0);
  const cloudTime = remote?.updated_at ? Date.parse(remote.updated_at) : 0;

  if (remote && cloudTime > localTime) {
    state.prefs = { ...DEFAULT_PREFS, ...(remote.data || {}), updatedAt: remote.updated_at };
    await db.setMeta(prefsKey(), state.prefs);
  } else {
    const { error: saveError } = await supabase.from("user_settings").upsert({
      user_id: userId,
      data: state.prefs,
      updated_at: state.prefs.updatedAt || new Date(0).toISOString()
    }, { onConflict: "user_id" });
    if (saveError) throw saveError;
  }
}

async function syncNow() {
  if (!supabase || !state.user || state.syncBusy) return;
  if (!navigator.onLine) {
    state.syncStatus = "offline";
    setSyncBadge();
    return;
  }

  state.syncBusy = true;
  state.syncStatus = "busy";
  setSyncBadge();
  try {
    const userId = state.user.id;
    await syncSettings(userId);
    await syncTable("event", "events", "chant_events", userId);
    await syncTable("game", "games", "game_sessions", userId);
    await syncTable("timer", "timers", "timer_sessions", userId);
    await refreshActiveData();
    state.syncStatus = "ok";
  } catch (error) {
    console.error("Sync failed", error);
    state.syncStatus = "error";
  } finally {
    state.syncBusy = false;
    setSyncBadge();
    if (state.page !== "play") render();
  }
}

function saveEvent(event) {
  state.events.push(event);
  render();
  db.saveQueued("events", event, "event")
    .then(() => scheduleSync())
    .catch(() => {
      state.events = state.events.filter((item) => item.id !== event.id);
      render();
      toast(t("storageError"));
    });
}

function chant() {
  const before = stats();
  const now = new Date();
  const event = {
    id: uuid(),
    user_id: state.user?.id || null,
    mantra: state.prefs.mantra,
    created_at: now.toISOString(),
    timezone: state.prefs.timezone,
    local_date: dateKey(now),
    session_id: state.chantSessionId
  };
  saveEvent(event);
  db.setMeta(sessionKey(), state.chantSessionId).catch(() => {});
  if ((before.total + 1) % MALASIZE === 0) toast(t("malaComplete"));
  if (before.target && before.today < before.target && before.today + 1 >= before.target) {
    toast(t("targetComplete"));
  }
}

function saveTimerState() {
  return db.setMeta(timerKey(), state.timer);
}
function updateTimerUI() {
  const timer = state.timer;
  if (!timer) return;
  const elapsed = getTimerElapsed();
  const value = timer.mode === "down" ? Math.max(0, timer.durationMs - elapsed) : elapsed;
  const output = document.querySelector("#timerValue");
  if (output) output.textContent = formatDuration(value);
  const bar = document.querySelector("#timerProgress");
  if (bar && timer.durationMs) bar.style.width = `${Math.min(100, elapsed / timer.durationMs * 100)}%`;
}
async function saveTimerSession(result = "finished", elapsedOverride = null) {
  const timer = state.timer;
  const elapsed = Math.max(0, Math.floor(elapsedOverride ?? getTimerElapsed()));
  if (!elapsed || !timer.startedAt) return;
  const row = {
    id: timer.recordId || uuid(),
    user_id: state.user?.id || null,
    mode: timer.mode,
    duration_ms: elapsed,
    started_at: timer.startedAt,
    ended_at: new Date().toISOString(),
    result
  };
  state.timerSessions.push(row);
  await db.saveQueued("timers", row, "timer");
  scheduleSync();
}
async function finishTimer(result = "finished") {
  const timer = state.timer;
  const elapsed = Math.floor(getTimerElapsed());
  try { await saveTimerSession(result, elapsed); }
  catch { toast(t("storageError")); }
  state.timer = {
    ...timer, status: "complete", elapsedMs: elapsed, lastActiveAt: null,
    startedAt: null, recordId: null
  };
  await saveTimerState().catch(() => {});
  if (result === "complete") toast(t("timerDone"));
  render();
}
async function startTimer() {
  const timer = state.timer || defaultTimer();
  if (timer.status === "running") return;
  if (timer.status === "paused") {
    timer.status = "running";
    timer.lastActiveAt = Date.now();
    state.timer = timer;
  } else {
    const minutesInput = document.querySelector("#timerMinutes");
    const minutes = Number(minutesInput?.value || state.prefs.countdownMinutes || 15);
    if (timer.mode === "down" && (!Number.isFinite(minutes) || minutes < 1 || minutes > 720)) {
      toast(t("startError")); return;
    }
    if (timer.mode === "down") {
      state.prefs.countdownMinutes = minutes;
      await db.setMeta(prefsKey(), state.prefs).catch(() => {});
    }
    state.timer = {
      mode: timer.mode,
      status: "running",
      durationMs: timer.mode === "down" ? minutes * 60000 : 0,
      elapsedMs: 0,
      lastActiveAt: Date.now(),
      startedAt: new Date().toISOString(),
      recordId: uuid()
    };
  }
  await saveTimerState().catch(() => toast(t("storageError")));
  render();
}
async function setTimerMode(mode) {
  if (!["up", "down"].includes(mode) || ["running", "paused"].includes(state.timer.status)) return;
  state.timer = {
    ...defaultTimer(), mode,
    durationMs: (Number(state.prefs.countdownMinutes) || 15) * 60000
  };
  await saveTimerState().catch(() => {});
  render();
}
async function resetTimer() {
  const timer = state.timer;
  if (["running", "paused"].includes(timer.status) && getTimerElapsed() > 0) {
    try { await saveTimerSession("reset"); } catch { toast(t("storageError")); }
  }
  state.timer = {
    ...defaultTimer(), mode: timer.mode,
    durationMs: timer.mode === "down" ? (Number(state.prefs.countdownMinutes) || 15) * 60000 : 0
  };
  await saveTimerState().catch(() => {});
  render();
}
function commitTimerForVisibility() {
  if (state.timer?.status === "running") {
    state.timer.elapsedMs = getTimerElapsed();
    state.timer.lastActiveAt = Date.now();
    saveTimerState().catch(() => {});
  }
}
function pulseTimer() {
  if (state.timer?.status !== "running") return;
  const elapsed = getTimerElapsed();
  updateTimerUI();
  if (state.timer.mode === "down" && elapsed >= state.timer.durationMs) {
    state.timer.elapsedMs = state.timer.durationMs;
    state.timer.lastActiveAt = null;
    finishTimer("complete");
    return;
  }
  if (Math.floor(Date.now() / 10000) !== Math.floor((Date.now() - 250) / 10000)) {
    state.timer.elapsedMs = elapsed;
    state.timer.lastActiveAt = Date.now();
    saveTimerState().catch(() => {});
  }
}

function persistGame() {
  const game = state.game;
  if (!game) return;
  game.record.score = game.score;
  game.record.mantra = state.prefs.mantra;
  game.record.duration_ms = Math.max(0, Date.now() - new Date(game.record.started_at).getTime());
  db.saveQueued("games", game.record, "game")
    .then(() => scheduleSync())
    .catch(() => toast(t("storageError")));
}
function finishGame(result) {
  const game = state.game;
  if (!game || game.record.ended_at) return;
  game.over = true;
  game.record.score = game.score;
  game.record.result = result;
  game.record.ended_at = new Date().toISOString();
  game.record.duration_ms = Math.max(0, Date.parse(game.record.ended_at) - Date.parse(game.record.started_at));
  persistGame();
  render();
}
function abandonGame() {
  if (!state.game) return;
  if (!state.game.record.ended_at) {
    state.game.record.ended_at = new Date().toISOString();
    state.game.record.result = "abandoned";
    state.game.record.score = state.game.score;
    persistGame();
  }
  state.game = null;
  stopGameRuntime();
}
function startGame(kind) {
  if (!["bubble", "snake"].includes(kind)) return;
  if (state.game && !state.game.record.ended_at) abandonGame();
  const record = {
    id: uuid(),
    user_id: state.user?.id || null,
    game: kind,
    score: 0,
    mantra: state.prefs.mantra,
    started_at: new Date().toISOString(),
    ended_at: null,
    duration_ms: 0,
    result: null
  };
  state.games.push(record);
  state.game = {
    id: record.id, kind, score: 0, paused: false, over: false, record,
    target: kind === "bubble" ? 20 : null,
    bubbles: [],
    snake: [{ x: 12, y: 12 }, { x: 11, y: 12 }, { x: 10, y: 12 }],
    direction: "right", nextDirection: "right", food: null
  };
  db.saveQueued("games", record, "game").then(() => scheduleSync()).catch(() => toast(t("storageError")));
  if (location.hash === "#play") render();
  else location.hash = "#play";
}
function updateGameScore() {
  const game = state.game;
  if (!game) return;
  game.score += 1;
  game.record.score = game.score;
  const score = document.querySelector("#gameScore");
  if (score) score.textContent = formatNumber(game.score);
  const best = document.querySelector("#gameBest");
  if (best) best.textContent = formatNumber(bestScore(game.kind));
  persistGame();
}
function randomPosition(field) {
  const rect = field.getBoundingClientRect();
  const size = 112;
  const positions = [];
  for (let i = 0; i < 18; i++) {
    const x = 12 + Math.random() * 76;
    const y = 12 + Math.random() * 72;
    if (positions.every((p) => Math.hypot((x - p.x) * rect.width / 100, (y - p.y) * rect.height / 100) > size)) {
      return { x, y };
    }
    positions.push({ x, y });
  }
  return { x: 18 + Math.random() * 64, y: 18 + Math.random() * 60 };
}
function spawnBubble() {
  const game = state.game;
  const field = document.querySelector("#bubbleField");
  if (!game || !field || game.over || game.paused || game.score >= game.target) return;
  const bubbles = [...field.querySelectorAll(".bubble")];
  for (const bubble of bubbles) {
    if (Date.now() - Number(bubble.dataset.born) > 9500) bubble.remove();
  }
  if (bubbles.length >= 7) return;
  const position = randomPosition(field);
  const size = 82 + Math.random() * 40;
  const button = document.createElement("button");
  button.className = "bubble";
  button.dataset.action = "pop-bubble";
  button.dataset.bid = uuid();
  button.dataset.born = String(Date.now());
  button.style.left = `${position.x}%`;
  button.style.top = `${position.y}%`;
  button.style.setProperty("--bubble-size", `${size}px`);
  button.setAttribute("aria-label", `${t("pop")}: ${currentMantra().text}`);
  button.textContent = currentMantra().text;
  field.append(button);
}
function popBubble(eventTarget) {
  const button = eventTarget.closest(".bubble");
  const game = state.game;
  if (!button || !game || game.kind !== "bubble" || game.paused || game.over) return;
  button.classList.add("popping");
  setTimeout(() => button.remove(), 180);
  updateGameScore();
  if (game.score >= game.target) {
    setTimeout(() => finishGame("complete"), 180);
  }
}

const DIRECTIONS = {
  up: { x: 0, y: -1 }, down: { x: 0, y: 1 },
  left: { x: -1, y: 0 }, right: { x: 1, y: 0 }
};
function setSnakeDirection(direction) {
  const game = state.game;
  if (!game || game.kind !== "snake" || game.over || game.paused) return;
  const next = DIRECTIONS[direction];
  const current = DIRECTIONS[game.direction];
  if (!next || (next.x === -current.x && next.y === -current.y)) return;
  game.nextDirection = direction;
}
function placeFood() {
  const game = state.game;
  if (!game) return null;
  for (let tries = 0; tries < 1000; tries++) {
    const candidate = { x: Math.floor(Math.random() * 24), y: Math.floor(Math.random() * 24) };
    if (!game.snake.some((part) => part.x === candidate.x && part.y === candidate.y)) return candidate;
  }
  return { x: 1, y: 1 };
}
function drawSnake() {
  const canvas = document.querySelector("#snakeCanvas");
  const game = state.game;
  if (!canvas || !game || game.kind !== "snake") return;
  const ctx = canvas.getContext("2d");
  const cell = canvas.width / 24;
  const dark = currentTheme() === "dark";
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = dark ? "#211d1a" : "#fbf5e9";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = dark ? "rgba(255,255,255,.035)" : "rgba(106,71,42,.045)";
  ctx.lineWidth = 1;
  for (let n = 1; n < 24; n++) {
    ctx.beginPath(); ctx.moveTo(n * cell, 0); ctx.lineTo(n * cell, canvas.height); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, n * cell); ctx.lineTo(canvas.width, n * cell); ctx.stroke();
  }
  game.snake.forEach((part, index) => {
    ctx.fillStyle = index === 0 ? (dark ? "#f4c27c" : "#963e1a") : (dark ? "#c47b43" : "#bd6b35");
    const radius = index === 0 ? 7 : 5;
    ctx.beginPath();
    ctx.roundRect(part.x * cell + 2, part.y * cell + 2, cell - 4, cell - 4, radius);
    ctx.fill();
  });
  const food = document.querySelector("#snakeFood");
  if (food && game.food) {
    food.style.left = `${(game.food.x + 0.5) / 24 * 100}%`;
    food.style.top = `${(game.food.y + 0.5) / 24 * 100}%`;
    food.textContent = currentMantra().text;
    food.setAttribute("aria-label", currentMantra().text);
  }
}
function snakeStep() {
  const game = state.game;
  if (!game || game.over || game.paused) return;
  game.direction = game.nextDirection;
  const vector = DIRECTIONS[game.direction];
  const oldHead = game.snake[0];
  const head = { x: (oldHead.x + vector.x + 24) % 24, y: (oldHead.y + vector.y + 24) % 24 };
  const eating = game.food && head.x === game.food.x && head.y === game.food.y;
  const bodyToCheck = eating ? game.snake : game.snake.slice(0, -1);
  if (bodyToCheck.some((part) => part.x === head.x && part.y === head.y)) {
    finishGame("self-collision");
    return;
  }
  game.snake = [head, ...game.snake.slice(0, eating ? game.snake.length : game.snake.length - 1)];
  if (eating) {
    updateGameScore();
    game.food = placeFood();
  }
  drawSnake();
}
function snakeFrame(timestamp) {
  const game = state.game;
  if (!game || game.kind !== "snake" || game.paused || game.over) return;
  if (!snakeLastFrame) snakeLastFrame = timestamp;
  snakeAccumulator += Math.min(250, timestamp - snakeLastFrame);
  snakeLastFrame = timestamp;
  while (snakeAccumulator >= 125) {
    snakeAccumulator -= 125;
    snakeStep();
    if (!state.game || state.game.over || state.game.paused) break;
  }
  drawSnake();
  if (state.game && !state.game.over && !state.game.paused) snakeRAF = requestAnimationFrame(snakeFrame);
}
function startSnakeRuntime() {
  if (!state.game || state.game.kind !== "snake" || state.game.paused || state.game.over) return;
  if (!state.game.food) state.game.food = placeFood();
  drawSnake();
  snakeAccumulator = 0;
  snakeLastFrame = 0;
  snakeRAF = requestAnimationFrame(snakeFrame);
}
function stopGameRuntime() {
  clearInterval(bubbleInterval);
  bubbleInterval = null;
  bubbleFieldRef = null;
  if (snakeRAF) cancelAnimationFrame(snakeRAF);
  snakeRAF = null;
  snakeCanvasRef = null;
  snakeAccumulator = 0;
}
function mountGame() {
  if (state.page !== "play" || !state.game) {
    stopGameRuntime();
    return;
  }
  if (state.game.kind === "bubble") {
    const field = document.querySelector("#bubbleField");
    if (field !== bubbleFieldRef) {
      clearInterval(bubbleInterval);
      bubbleInterval = null;
      bubbleFieldRef = field;
      if (field && !state.game.paused && !state.game.over) {
        spawnBubble();
        bubbleInterval = setInterval(spawnBubble, 760);
      }
    } else if (state.game.paused || state.game.over) {
      clearInterval(bubbleInterval);
      bubbleInterval = null;
    } else if (!bubbleInterval) {
      spawnBubble();
      bubbleInterval = setInterval(spawnBubble, 760);
    }
  } else {
    const canvas = document.querySelector("#snakeCanvas");
    if (canvas !== snakeCanvasRef) {
      if (snakeRAF) cancelAnimationFrame(snakeRAF);
      snakeRAF = null;
      snakeCanvasRef = canvas;
      if (canvas) drawSnake();
      if (canvas && !state.game.paused && !state.game.over) startSnakeRuntime();
    } else if (state.game.paused || state.game.over) {
      if (snakeRAF) cancelAnimationFrame(snakeRAF);
      snakeRAF = null;
    } else if (canvas && !snakeRAF) startSnakeRuntime();
  }
}

function updateFullscreenUI() {
  state.fullscreen = Boolean(document.fullscreenElement) ||
    Boolean(document.querySelector("#chantView")?.classList.contains("fallback-fullscreen"));
  const back = document.querySelector(".fullscreen-back");
  if (back) back.hidden = !state.fullscreen;
  const button = document.querySelector('[data-action="fullscreen"]');
  if (button) button.textContent = state.fullscreen ? t("fullscreenBack") : t("fullscreen");
}
async function toggleFullscreen() {
  const element = document.querySelector("#chantView");
  if (!element) return;
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (element.requestFullscreen) {
      await element.requestFullscreen();
    } else {
      element.classList.toggle("fallback-fullscreen");
      updateFullscreenUI();
    }
  } catch {
    element.classList.add("fallback-fullscreen");
    updateFullscreenUI();
  }
}

async function exportData() {
  const payload = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    profile: state.user ? { id: state.user.id, email: state.user.email } : { mode: "guest" },
    preferences: state.prefs,
    chantingEvents: state.events,
    gameSessions: state.games,
    timerSessions: state.timerSessions
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `bhakti-naam-jap-${dateKey(Date.now())}.json`;
  a.click();
  URL.revokeObjectURL(url);
  toast(t("exportDone"));
}

async function clearGuestData() {
  if (state.user || !confirm(t("clearConfirm"))) return;
  try {
    await db.deleteGuestRecords();
    state.events = [];
    state.games = [];
    state.timerSessions = [];
    state.timer = defaultTimer();
    await saveTimerState();
    render();
    toast(t("clearSuccess"));
  } catch { toast(t("storageError")); }
}

async function deleteAccount() {
  if (!state.user || !supabase || !confirm(t("deleteConfirm"))) return;
  const userId = state.user.id;
  try {
    const { error } = await supabase.functions.invoke("delete-account");
    if (error) throw error;
    await db.deleteProfileRecords(userId);
    await supabase.auth.signOut().catch(() => {});
    state.user = null;
    state.profileKey = "guest";
    await activateUser(null);
    toast(t("deleteSuccess"));
    navigate("home");
  } catch (error) {
    console.error("Account deletion failed", error);
    toast(t("deleteFailed"));
  }
}

async function submitAuth(form) {
  if (!supabase) { toast(t("cloudSetup")); return; }
  const data = new FormData(form);
  const mode = form.dataset.mode;
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");
  try {
    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email, password,
        options: { data: { display_name: String(data.get("displayName") || "").trim() } }
      });
      if (error) throw error;
      toast(t("signupSent"));
      state.authMode = "login";
      render();
    } else if (mode === "forgot") {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${location.origin}/#auth`
      });
      if (error) throw error;
      toast(t("resetSent"));
    } else if (mode === "update") {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      toast(t("loginSuccess"));
      state.authMode = "login";
      render();
    } else {
      state.mergeOnLogin = Boolean(data.get("merge"));
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        state.mergeOnLogin = false;
        throw error;
      }
      toast(t("loginSuccess"));
    }
  } catch (error) {
    console.error("Authentication error", error);
    toast(t("authError"));
  }
}

async function saveSettings(form) {
  const data = new FormData(form);
  const target = Number(data.get("target"));
  const countdownMinutes = Number(data.get("countdownMinutes"));
  const timezone = String(data.get("timezone") || "").trim();
  if (!Number.isInteger(target) || target < 0 || target > 10000000 ||
      !Number.isInteger(countdownMinutes) || countdownMinutes < 1 || countdownMinutes > 720) {
    toast(t("startError")); return;
  }
  try { new Intl.DateTimeFormat("en", { timeZone: timezone }).format(); }
  catch { toast(t("startError")); return; }

  const history = [...(state.prefs.targetHistory || [])];
  if (target !== Number(state.prefs.target)) {
    history.push({ target, changed_at: new Date().toISOString(), id: uuid() });
  }
  savePrefs({
    target, timezone, countdownMinutes,
    targetHistory: history.slice(-100)
  });
  toast(t("targetSaved"));
}

async function handleClick(event) {
  const nav = event.target.closest("[data-nav]");
  if (nav) {
    event.preventDefault();
    navigate(nav.dataset.nav);
    nav.closest("details")?.removeAttribute("open");
    return;
  }

  const actionElement = event.target.closest("[data-action]");
  if (actionElement) {
    event.preventDefault();
    const action = actionElement.dataset.action;
    if (action === "chant") { chant(); return; }
    if (action === "toggle-language") {
      savePrefs({ language: state.lang === "hi" ? "en" : "hi" });
      toast(t("languageChanged")); return;
    }
    if (action === "toggle-theme") {
      const next = currentTheme() === "dark" ? "light" : "dark";
      savePrefs({ theme: next }); toast(t("themeChanged")); return;
    }
    if (action === "set-theme") {
      savePrefs({ theme: actionElement.dataset.theme }); toast(t("themeChanged")); return;
    }
    if (action === "timer-mode") { await setTimerMode(actionElement.dataset.mode); return; }
    if (action === "timer-start" || action === "timer-resume") { await startTimer(); return; }
    if (action === "timer-pause") {
      state.timer.elapsedMs = getTimerElapsed();
      state.timer.status = "paused";
      state.timer.lastActiveAt = null;
      await saveTimerState().catch(() => {});
      render(); return;
    }
    if (action === "timer-finish") { await finishTimer("finished"); return; }
    if (action === "timer-reset") { await resetTimer(); return; }
    if (action === "fullscreen" || action === "fullscreen-back") { await toggleFullscreen(); return; }
    if (action === "start-game") { startGame(actionElement.dataset.game); return; }
    if (action === "pop-bubble") { popBubble(actionElement); return; }
    if (action === "pause-game") {
      if (state.game) {
        state.game.paused = !state.game.paused;
        render();
      }
      return;
    }
    if (action === "restart-game") {
      const kind = state.game?.kind;
      if (!kind) return;
      if (state.game && !state.game.record.ended_at) {
        state.game.record.ended_at = new Date().toISOString();
        state.game.record.result = "restarted";
        persistGame();
      }
      state.game = null;
      startGame(kind);
      return;
    }
    if (action === "snake-dir") { setSnakeDirection(actionElement.dataset.dir); return; }
    if (action === "auth-mode") {
      state.authMode = actionElement.dataset.mode;
      render(); return;
    }
    if (action === "export") { await exportData(); return; }
    if (action === "clear-guest") { await clearGuestData(); return; }
    if (action === "delete-account") { await deleteAccount(); return; }
    if (action === "logout") {
      if (supabase) await supabase.auth.signOut();
      toast(t("logoutSuccess"));
      navigate("home"); return;
    }
    if (action === "sync-now") { await syncNow(); return; }
    if (action === "install") {
      if (installPrompt) {
        await installPrompt.prompt();
        installPrompt = null;
      } else toast(t("installHelp"));
      return;
    }
  }

  const area = event.target.closest("[data-chant-area]");
  if (area && !event.target.closest("button,a,input,select,summary,[data-no-count]")) chant();
}

root.addEventListener("click", (event) => { void handleClick(event); });
root.addEventListener("change", (event) => {
  if (event.target.id === "mantraSelect") {
    savePrefs({ mantra: event.target.value }, false);
    if (state.game) {
      state.game.record.mantra = event.target.value;
      document.querySelectorAll(".bubble").forEach((bubble) => {
        bubble.textContent = currentMantra().text;
        bubble.setAttribute("aria-label", `${t("pop")}: ${currentMantra().text}`);
      });
      const food = document.querySelector("#snakeFood");
      if (food) food.textContent = currentMantra().text;
      persistGame();
      if (state.page === "play" && state.game.kind === "snake") drawSnake();
    }
    render();
  }
});
root.addEventListener("submit", (event) => {
  event.preventDefault();
  if (event.target.id === "settingsForm") void saveSettings(event.target);
  if (event.target.id === "authForm") void submitAuth(event.target);
});
root.addEventListener("keydown", (event) => {
  const chantArea = event.target.closest?.("[data-chant-area]");
  if (chantArea && (event.key === " " || event.key === "Enter")) {
    event.preventDefault(); chant(); return;
  }
  if (state.page !== "play" || state.game?.kind !== "snake" || event.target.matches("input,textarea,select")) return;
  const key = event.key.toLowerCase();
  const direction = ({
    arrowup: "up", w: "up", arrowdown: "down", s: "down",
    arrowleft: "left", a: "left", arrowright: "right", d: "right"
  })[key];
  if (direction) {
    event.preventDefault();
    setSnakeDirection(direction);
  }
});
root.addEventListener("pointerdown", (event) => {
  if (event.target.closest("#snakeCanvas")) swipeStart = { x: event.clientX, y: event.clientY };
});
root.addEventListener("pointerup", (event) => {
  if (!swipeStart || !event.target.closest("#snakeCanvas")) { swipeStart = null; return; }
  const dx = event.clientX - swipeStart.x;
  const dy = event.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 18) return;
  setSnakeDirection(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up"));
});

window.addEventListener("hashchange", () => {
  const next = pageFromHash();
  if (state.page === "play" && next !== "play") abandonGame();
  state.page = next;
  render();
});
document.addEventListener("fullscreenchange", updateFullscreenUI);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") commitTimerForVisibility();
  else {
    pulseTimer();
    if (navigator.onLine) scheduleSync(100);
  }
});
window.addEventListener("pagehide", commitTimerForVisibility);
window.addEventListener("online", () => { state.syncStatus = "pending"; setSyncBadge(); scheduleSync(100); });
window.addEventListener("offline", () => { state.syncStatus = "offline"; setSyncBadge(); toast(t("offline")); });
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener("appinstalled", () => toast(t("install")));

async function init() {
  try {
    await db.open();
    state.profileKey = "guest";
    state.prefs = { ...DEFAULT_PREFS, ...(await db.meta("prefs:guest", {})) };
    state.timer = await db.meta("timer:guest", null) || defaultTimer();
    state.chantSessionId = await db.meta("chant-session:guest", uuid());

    if (supabase) {
      const { data } = await supabase.auth.getSession();
      state.user = data.session?.user || null;
      state.profileKey = profileKey();
      state.prefs = { ...DEFAULT_PREFS, ...(await db.meta(prefsKey(), {})) };
      state.timer = await db.meta(timerKey(), null) || defaultTimer();
      state.chantSessionId = await db.meta(sessionKey(), uuid());
      await refreshActiveData();
      state.ready = true;
      render();

      supabase.auth.onAuthStateChange((_event, session) => {
        const merge = state.mergeOnLogin;
        state.mergeOnLogin = false;
        queueMicrotask(() => {
          void activateUser(session?.user || null, merge);
        });
      });
      if (state.user) scheduleSync(250);
    } else {
      await refreshActiveData();
      state.ready = true;
      render();
    }

    if (!timerPulse) timerPulse = setInterval(pulseTimer, 250);
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch((error) => console.warn("Service worker unavailable", error));
    }
  } catch (error) {
    console.error("Application initialization failed", error);
    root.innerHTML = `<main class="fatal-error"><h1>Bhakti Naam Jap</h1><p>Local storage could not be opened. Use a current browser and run this app from localhost or HTTPS.</p></main>`;
  }
}

const host = document.createElement("div");
host.id = "toastHost";
host.setAttribute("aria-live", "polite");
host.setAttribute("aria-atomic", "false");
document.body.append(host);
toastHost = host;

if (!location.hash) history.replaceState(null, "", "#home");
state.page = pageFromHash();
void init();
