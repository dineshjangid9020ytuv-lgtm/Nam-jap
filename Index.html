Below is a runnable Vite project. **Guest chanting, IndexedDB persistence, timers, statistics, both games, Hindi/English, themes, and the PWA shell work without cloud credentials.** Supabase authentication and cross-device synchronization become available after you create a Supabase project and follow the setup instructions at the end. There are no embedded credentials or simulated cloud services.

## Project structure

```text
bhakti-naam-jap/
├── .env.example
├── index.html
├── package.json
├── public/
│   ├── icon.svg
│   ├── manifest.webmanifest
│   └── sw.js
├── src/
│   ├── main.js
│   └── style.css
└── supabase/
    ├── schema.sql
    └── functions/
        └── delete-account/
            └── index.ts
```

## `package.json`

```json
{
  "name": "bhakti-naam-jap",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@supabase/supabase-js": "^2.49.1"
  },
  "devDependencies": {
    "vite": "^6.1.0"
  }
}
```

## `.env.example`

```dotenv
# Optional for local guest mode. Set both values to enable real Supabase auth and cloud sync.
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

## `index.html`

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#f5eee3" />
    <meta name="description" content="A peaceful place for daily Naam Jap, mala counting and mindful progress." />
    <meta property="og:title" content="Bhakti Naam Jap" />
    <meta property="og:description" content="A peaceful place for daily Naam Jap." />
    <meta property="og:type" content="website" />
    <meta name="robots" content="index,follow" />
    <link rel="canonical" href="/" />
    <link rel="manifest" href="/manifest.webmanifest" />
    <link rel="icon" href="/icon.svg" type="image/svg+xml" />
    <meta name="color-scheme" content="light dark" />
    <title>Bhakti Naam Jap — A peaceful place for Naam Jap</title>
  </head>
  <body>
    <div id="app">
      <div class="initial-loading" role="status">Loading Bhakti Naam Jap…</div>
    </div>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

## `public/manifest.webmanifest`

```json
{
  "id": "/",
  "name": "Bhakti Naam Jap",
  "short_name": "Naam Jap",
  "description": "A peaceful devotional chanting and mala-counting application.",
  "start_url": "/#home",
  "scope": "/",
  "display": "standalone",
  "orientation": "any",
  "background_color": "#f5eee3",
  "theme_color": "#a94718",
  "icons": [
    {
      "src": "/icon.svg",
      "sizes": "any",
      "type": "image/svg+xml",
      "purpose": "any maskable"
    }
  ]
}
```

## `public/icon.svg`

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#a94718"/>
  <circle cx="256" cy="256" r="174" fill="none" stroke="#f5dfb8" stroke-width="12" opacity=".8"/>
  <circle cx="256" cy="82" r="15" fill="#fff5df"/>
  <circle cx="347" cy="108" r="11" fill="#fff5df"/>
  <circle cx="412" cy="174" r="11" fill="#fff5df"/>
  <circle cx="430" cy="256" r="11" fill="#fff5df"/>
  <circle cx="404" cy="345" r="11" fill="#fff5df"/>
  <circle cx="340" cy="409" r="11" fill="#fff5df"/>
  <circle cx="256" cy="430" r="11" fill="#fff5df"/>
  <circle cx="171" cy="407" r="11" fill="#fff5df"/>
  <circle cx="107" cy="341" r="11" fill="#fff5df"/>
  <circle cx="82" cy="256" r="11" fill="#fff5df"/>
  <circle cx="108" cy="170" r="11" fill="#fff5df"/>
  <circle cx="174" cy="106" r="11" fill="#fff5df"/>
  <path d="M256 178c-31 29-46 55-46 80 0 28 20 48 46 48s46-20 46-48c0-25-15-51-46-80Z" fill="#fff5df"/>
  <path d="M198 294c-29 7-47 21-53 42 28 6 55-1 76-20M314 294c29 7 47 21 53 42-28 6-55-1-76-20" fill="none" stroke="#fff5df" stroke-width="13" stroke-linecap="round"/>
  <text x="256" y="378" text-anchor="middle" font-family="serif" font-size="36" fill="#fff5df">ॐ</text>
</svg>
```

## `public/sw.js`

```js
const CACHE_NAME = "bhakti-shell-v1";
const APP_SHELL = ["/", "/manifest.webmanifest", "/icon.svg"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Never cache auth, database, or other API responses.
  if (/\/(auth|rest|functions)\/v1\//.test(url.pathname)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put("/", copy));
          return response;
        })
        .catch(async () => (await caches.match(request)) || caches.match("/"))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});
```

## `src/main.js`

```js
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
```

## `src/style.css`

```css
:root {
  color-scheme: light;
  --bg: #f5eee3;
  --bg-deep: #eee2d0;
  --surface: #fffaf1;
  --surface-raised: #fffdf8;
  --text: #30251d;
  --muted: #756457;
  --line: #e5d5c0;
  --saffron: #a94718;
  --saffron-dark: #853712;
  --saffron-soft: #f0dfc5;
  --gold: #c58a45;
  --bead: #d8c5aa;
  --black-bead: #11100f;
  --danger: #a0392f;
  --shadow: 0 14px 38px rgba(77, 49, 27, .08);
  --radius: 22px;
  --radius-sm: 13px;
  --focus: 0 0 0 3px rgba(169, 71, 24, .3);
  font-family: Inter, "Noto Sans Devanagari", "Nirmala UI", Mangal, system-ui, sans-serif;
}
body[data-theme="dark"] {
  color-scheme: dark;
  --bg: #201d1a;
  --bg-deep: #29231e;
  --surface: #2b2621;
  --surface-raised: #342d26;
  --text: #f1e6d7;
  --muted: #c0ad98;
  --line: #514437;
  --saffron: #e49a55;
  --saffron-dark: #c97937;
  --saffron-soft: #503a29;
  --gold: #dfb271;
  --bead: #8b7762;
  --black-bead: #080808;
  --danger: #f08b7d;
  --shadow: 0 14px 40px rgba(0, 0, 0, .22);
  --focus: 0 0 0 3px rgba(228, 154, 85, .35);
}
* { box-sizing: border-box; }
html { min-width: 320px; scroll-behavior: smooth; }
body {
  margin: 0;
  min-height: 100vh;
  color: var(--text);
  background:
    radial-gradient(ellipse at 8% 5%, rgba(197, 138, 69, .08), transparent 28rem),
    radial-gradient(ellipse at 93% 20%, rgba(169, 71, 24, .035), transparent 30rem),
    var(--bg);
  line-height: 1.55;
}
body[data-theme="dark"] {
  background:
    radial-gradient(ellipse at 12% 0%, rgba(203, 125, 58, .09), transparent 28rem),
    var(--bg);
}
a { color: inherit; text-decoration: none; }
button, input, select { font: inherit; }
button, a, select { -webkit-tap-highlight-color: transparent; }
button { color: inherit; }
button:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible, [tabindex]:focus-visible {
  outline: none;
  box-shadow: var(--focus);
}
button:disabled { opacity: .52; cursor: not-allowed; }
.initial-loading, .fatal-error { max-width: 720px; margin: 15vh auto; padding: 2rem; color: var(--muted); }
.site-header {
  position: sticky;
  z-index: 20;
  top: 0;
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--bg) 94%, transparent);
  backdrop-filter: blur(12px);
}
.header-main {
  width: min(1180px, 100% - 36px);
  margin: auto;
  min-height: 78px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.brand { display: flex; align-items: center; gap: 11px; min-width: 190px; }
.brand-mark {
  width: 44px; height: 44px; display: grid; place-items: center;
  color: #fff5e4; background: var(--saffron); border-radius: 50%;
  box-shadow: 0 5px 14px rgba(125, 53, 19, .2); font-size: 22px;
}
.brand strong { display: block; font-size: 16px; letter-spacing: -.02em; }
.brand small { display: block; color: var(--muted); font-size: 11px; }
.header-controls { display: flex; align-items: center; justify-content: flex-end; gap: 9px; }
.mantra-picker { display: grid; gap: 2px; min-width: 200px; }
.mantra-picker span { color: var(--muted); font-size: 10px; text-transform: uppercase; letter-spacing: .08em; }
.mantra-picker select {
  max-width: 270px; border: 1px solid var(--line); border-radius: 11px;
  background: var(--surface); color: var(--text); padding: 8px 28px 8px 10px;
}
.icon-button, .more-menu summary {
  width: 42px; height: 42px; border: 1px solid var(--line);
  border-radius: 50%; background: var(--surface); cursor: pointer;
  display: grid; place-items: center; font-weight: 700; color: var(--text);
}
.icon-button:hover, .more-menu summary:hover { border-color: var(--gold); transform: translateY(-1px); }
.theme-button { font-size: 20px; }
.more-menu { position: relative; }
.more-menu summary { list-style: none; font-size: 13px; letter-spacing: 2px; }
.more-menu summary::-webkit-details-marker { display: none; }
.menu-panel {
  position: absolute; top: 50px; right: 0; min-width: 210px; padding: 8px;
  border: 1px solid var(--line); border-radius: 16px; background: var(--surface-raised);
  box-shadow: var(--shadow); display: grid; gap: 2px;
}
.menu-panel a, .menu-logout {
  width: 100%; border: 0; padding: 10px 12px; border-radius: 10px;
  text-align: left; background: transparent; color: var(--text); cursor: pointer;
}
.menu-panel a:hover, .menu-logout:hover { background: var(--saffron-soft); }
.main-nav {
  width: min(1180px, 100% - 36px); margin: auto;
  min-height: 44px; display: flex; align-items: center; gap: 8px;
  overflow-x: auto; scrollbar-width: none;
}
.main-nav::-webkit-scrollbar { display: none; }
.main-nav a {
  white-space: nowrap; padding: 9px 13px; border-radius: 10px 10px 0 0;
  color: var(--muted); font-size: 13px; font-weight: 650;
}
.main-nav a:hover, .main-nav a.active { color: var(--saffron); background: var(--saffron-soft); }
.nav-account { margin-left: auto; color: var(--muted); font-size: 12px; white-space: nowrap; }
.sync-badge {
  min-height: 24px; padding: 3px max(18px, calc((100% - 1180px) / 2));
  color: var(--muted); font-size: 11px; text-align: right;
  background: color-mix(in srgb, var(--surface) 55%, transparent);
}
.sync-badge[data-status="error"] { color: var(--danger); }
.page-wrap { width: min(1050px, 100% - 36px); margin: 34px auto 70px; }
.narrow-page { width: min(720px, 100% - 36px); }
.page-intro { margin-bottom: 22px; }
.page-intro h1, h1, h2, h3, p { margin-top: 0; }
.page-intro h1, .welcome-panel h1, .chant-topline h1, .play-heading h1 {
  margin-bottom: 8px; font-family: Georgia, "Noto Serif Devanagari", serif;
  font-weight: 600; letter-spacing: -.025em; line-height: 1.2;
}
.page-intro h1 { font-size: clamp(30px, 5vw, 42px); }
.page-intro > p:last-child { color: var(--muted); max-width: 680px; }
.eyebrow { margin: 0 0 6px; color: var(--saffron); font-size: 11px; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
.card {
  border: 1px solid var(--line); border-radius: var(--radius); padding: 24px;
  background: var(--surface); box-shadow: var(--shadow);
}
.welcome-panel {
  position: relative; overflow: hidden; display: flex; align-items: center; justify-content: space-between;
  min-height: 300px; padding: clamp(26px, 5vw, 56px); border: 1px solid var(--line);
  border-radius: 30px; background: linear-gradient(115deg, var(--surface-raised), var(--saffron-soft));
  box-shadow: var(--shadow);
}
.welcome-copy { max-width: 700px; position: relative; z-index: 1; }
.welcome-panel h1 { font-size: clamp(32px, 5vw, 52px); }
.welcome-panel p:not(.eyebrow):not(.hero-mantra) { max-width: 550px; color: var(--muted); }
.hero-mantra { margin: 19px 0; color: var(--saffron-dark); font-size: clamp(19px, 3vw, 25px); }
.welcome-mark {
  width: 220px; height: 220px; flex: 0 0 220px; position: relative; margin: 0 20px;
  display: grid; place-items: center; border: 1px solid rgba(169, 71, 24, .22); border-radius: 50%;
}
.welcome-mark::before, .welcome-mark::after {
  content: ""; position: absolute; inset: 17px; border: 1px dashed rgba(169, 71, 24, .3); border-radius: 50%;
}
.welcome-mark::after { inset: 37px; border-style: solid; opacity: .65; }
.welcome-mark span { z-index: 1; color: var(--saffron); font-size: 62px; }
.welcome-mark i {
  position: absolute; width: 9px; height: 9px; border-radius: 50%; background: var(--gold);
}
.welcome-mark i:nth-of-type(1) { top: 9%; left: 50%; }
.welcome-mark i:nth-of-type(2) { right: 8%; bottom: 27%; }
.welcome-mark i:nth-of-type(3) { left: 8%; bottom: 27%; }
.hero-actions, .settings-options, .contact-links, .receipt-actions {
  display: flex; align-items: center; flex-wrap: wrap; gap: 10px;
}
.button {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 44px; padding: 10px 17px; border: 1px solid transparent; border-radius: 13px;
  cursor: pointer; font-weight: 700; text-align: center; transition: transform .16s ease, background .16s ease, box-shadow .16s ease;
}
.button:hover { transform: translateY(-1px); }
.button:active { transform: translateY(1px) scale(.99); }
.button.primary { background: var(--saffron); color: #fff9ed; box-shadow: 0 5px 14px rgba(131, 54, 18, .15); }
.button.primary:hover { background: var(--saffron-dark); }
body[data-theme="dark"] .button.primary { color: #21170f; }
.button.secondary { border-color: var(--line); background: var(--surface-raised); color: var(--text); }
.button.secondary:hover { border-color: var(--gold); background: var(--saffron-soft); }
.button.quiet { background: transparent; border-color: var(--line); color: var(--muted); }
.button.danger { color: #fff; background: var(--danger); }
.text-link { border: 0; background: transparent; padding: 5px 0; color: var(--saffron); font-weight: 700; cursor: pointer; }
.text-link:hover { text-decoration: underline; }
.dashboard-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; margin-top: 20px; }
.lower-grid { align-items: stretch; }
.daily-card, .lifetime-card { min-height: 202px; }
.section-heading { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.section-heading h2, .section-heading h3 { margin-bottom: 12px; }
.today-count { color: var(--saffron); font-size: 25px; font-weight: 800; }
.lifetime-number { display: block; margin: 8px 0 14px; font-size: clamp(36px, 6vw, 52px); letter-spacing: -.04em; }
.lifetime-foot, .progress-copy { display: flex; justify-content: space-between; gap: 12px; color: var(--muted); font-size: 13px; }
.progress-track {
  width: 100%; height: 9px; overflow: hidden; margin: 13px 0 9px;
  background: var(--bg-deep); border-radius: 999px;
}
.progress-track span { display: block; height: 100%; border-radius: inherit; background: var(--saffron); transition: width .4s ease; }
.progress-track.large { height: 12px; }
.subtle, .field-hint { color: var(--muted); font-size: 13px; }
.card .text-link { margin-top: 10px; display: inline-block; }
.timer-card { display: flex; flex-direction: column; }
.timer-modes { display: flex; gap: 8px; margin: 5px 0 12px; }
.timer-modes button {
  padding: 8px 12px; border: 1px solid var(--line); border-radius: 10px;
  background: var(--surface-raised); color: var(--muted); cursor: pointer;
}
.timer-modes button.selected { color: var(--saffron); border-color: var(--gold); background: var(--saffron-soft); }
.duration-field, .form-card label, .auth-card label {
  display: grid; gap: 7px; margin-bottom: 14px; color: var(--muted); font-size: 13px; font-weight: 650;
}
.duration-field input, .form-card input, .auth-card input {
  min-height: 44px; width: 100%; padding: 10px 12px; border: 1px solid var(--line);
  border-radius: 11px; color: var(--text); background: var(--surface-raised);
}
.timer-readout {
  padding: 4px 0 10px; font-variant-numeric: tabular-nums;
  font-size: clamp(34px, 5vw, 45px); font-weight: 750; letter-spacing: .04em;
}
.timer-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; }
.timer-actions .button { min-height: 40px; padding: 8px 13px; }
.timer-status { max-width: 48%; color: var(--muted); font-size: 12px; text-align: right; }
.recent-list, .plain-list { margin: 0; padding: 0; list-style: none; }
.recent-list li {
  display: grid; grid-template-columns: 9px 1fr auto; align-items: center; gap: 10px;
  padding: 11px 0; border-bottom: 1px solid var(--line); font-size: 13px;
}
.recent-list li:last-child { border-bottom: 0; }
.recent-list li > span:nth-child(2) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.recent-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--gold); }
.recent-list time, .game-history time { color: var(--muted); font-size: 11px; }
.empty-state { padding: 14px 0; color: var(--muted); }
.stat-strip {
  display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; margin: 20px 0;
}
.mini-stat {
  min-width: 0; padding: 15px 17px; border: 1px solid var(--line); border-radius: 16px;
  background: var(--surface); box-shadow: 0 6px 20px rgba(77,49,27,.035);
}
.mini-stat span, .mini-stat small { display: block; color: var(--muted); font-size: 11px; }
.mini-stat strong { display: block; margin: 5px 0 1px; overflow: hidden; text-overflow: ellipsis; font-size: clamp(18px, 3vw, 25px); font-variant-numeric: tabular-nums; }
.chant-page { max-width: 940px; }
.chant-topline, .play-heading { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-bottom: 18px; }
.chant-topline h1, .play-heading h1 { font-size: clamp(22px, 4vw, 34px); }
.chant-stage {
  position: relative; overflow: hidden; padding: 26px 18px 24px;
  border: 1px solid var(--line); border-radius: 30px;
  background:
    radial-gradient(circle at 50% 43%, rgba(197,138,69,.12), transparent 13rem),
    var(--surface);
  box-shadow: var(--shadow);
}
.chant-hit-area {
  min-height: 490px; display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: 13px; cursor: pointer; user-select: none; touch-action: manipulation;
}
.tap-hint { margin: 0; color: var(--muted); font-size: 13px; }
.mala-ring {
  --ring-size: min(74vw, 330px);
  --bead-radius: calc(var(--ring-size) / 2 - 9px);
  position: relative; display: grid; place-items: center; width: var(--ring-size); height: var(--ring-size);
  margin: 5px 0; border: 1px solid color-mix(in srgb, var(--gold) 38%, transparent); border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--saffron-soft) 42%, transparent), transparent 67%);
}
.mala-ring::before {
  content: ""; position: absolute; inset: 17%; border: 1px dashed color-mix(in srgb, var(--gold) 35%, transparent); border-radius: 50%;
}
.bead {
  position: absolute; left: 50%; top: 50%; width: 7px; height: 7px; margin: -3.5px;
  border-radius: 50%; background: var(--bead); border: 1px solid color-mix(in srgb, var(--text) 12%, transparent);
  transform: rotate(var(--a)) translateY(calc(0px - var(--bead-radius)));
  transition: background .2s ease, box-shadow .2s ease, transform .2s ease;
}
.bead.active {
  background: var(--black-bead); border-color: var(--black-bead);
  box-shadow: 0 0 0 1px rgba(0,0,0,.08);
  animation: bead-on .25s ease-out;
}
@keyframes bead-on { from { transform: rotate(var(--a)) translateY(calc(0px - var(--bead-radius))) scale(.65); } to { transform: rotate(var(--a)) translateY(calc(0px - var(--bead-radius))) scale(1); } }
.mala-center { position: relative; z-index: 1; display: flex; max-width: 73%; flex-direction: column; align-items: center; text-align: center; }
.mala-mantra { color: var(--saffron); font-size: clamp(13px, 2.3vw, 17px); line-height: 1.6; }
.chant-total { margin: 4px 0 -4px; font-size: clamp(38px, 8vw, 59px); line-height: 1.1; font-variant-numeric: tabular-nums; }
.mala-center > span:nth-of-type(2), .mala-center small { color: var(--muted); font-size: 12px; }
.mala-center small { margin-top: 6px; }
.count-button {
  min-width: min(280px, 82vw); min-height: 58px; border-radius: 17px;
  color: #fff8e9; background: var(--saffron); font-size: 17px; box-shadow: 0 8px 20px rgba(131,54,18,.18);
}
.count-button:hover { background: var(--saffron-dark); }
body[data-theme="dark"] .count-button { color: #20170f; }
.count-button-mark { font-size: 21px; }
.mala-caption { margin: 0; color: var(--muted); font-size: 12px; }
.chant-lower-grid { display: grid; grid-template-columns: 1.2fr .8fr; gap: 18px; margin-top: 18px; }
.target-card > strong { display: block; font-size: 28px; }
.target-card > p:last-child { color: var(--muted); }
.fullscreen-back { position: absolute; z-index: 3; top: 14px; left: 14px; }
.fullscreen-back[hidden] { display: none; }
#chantView:fullscreen, #chantView.fallback-fullscreen {
  position: fixed; z-index: 100; inset: 0; width: 100vw; height: 100dvh; max-width: none;
  overflow: auto; display: grid; place-items: center; border-radius: 0; background: var(--bg);
}
#chantView:fullscreen .chant-hit-area, #chantView.fallback-fullscreen .chant-hit-area { min-height: 100dvh; }
#chantView:fullscreen .mala-ring, #chantView.fallback-fullscreen .mala-ring { --ring-size: min(74vmin, 400px); }
.stats-main-grid { margin-top: 0; }
.chart-card { margin: 18px 0; }
.week-chart { height: 220px; display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; padding-top: 12px; }
.chart-column { display: grid; grid-template-rows: 22px 1fr 25px; gap: 6px; min-width: 0; text-align: center; }
.chart-value, .chart-label { color: var(--muted); font-size: 11px; }
.chart-bar-wrap { display: flex; align-items: flex-end; justify-content: center; height: 100%; border-bottom: 1px solid var(--line); }
.chart-bar { width: min(34px, 70%); min-height: 0; border-radius: 8px 8px 2px 2px; background: var(--saffron); transition: height .35s ease; }
.detail-row { display: flex; justify-content: space-between; padding: 9px 0; border-bottom: 1px solid var(--line); }
.plain-list li { padding: 9px 0; border-bottom: 1px solid var(--line); }
.plain-list li:last-child { border-bottom: 0; }
.game-history li { display: grid; grid-template-columns: 1fr auto; gap: 3px 12px; }
.game-history time { grid-column: 1 / -1; }
.game-cards { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
.game-card { position: relative; overflow: hidden; min-height: 295px; display: flex; flex-direction: column; align-items: flex-start; }
.game-card h2 { margin-bottom: 7px; }
.game-card p:not(.eyebrow) { color: var(--muted); }
.game-card .button { margin-top: auto; }
.game-emblem {
  position: absolute; top: 9px; right: 24px; color: color-mix(in srgb, var(--gold) 38%, transparent);
  font-size: 88px; line-height: 1;
}
.separation-note { color: var(--muted); text-align: center; font-size: 13px; }
.play-page { max-width: 950px; }
.game-toolbar { display: flex; align-items: center; gap: 18px; padding: 14px 18px; margin-bottom: 12px; }
.toolbar-actions { display: flex; gap: 7px; margin-left: auto; }
.toolbar-actions .button { min-height: 38px; padding: 7px 12px; }
.game-instructions { color: var(--muted); font-size: 13px; }
.bubble-field-wrap, .snake-wrap { width: min(100%, 690px); margin: 0 auto; }
.bubble-field {
  position: relative; min-height: min(64vh, 520px); overflow: hidden;
  border: 1px solid var(--line); border-radius: 26px; background:
    radial-gradient(circle at 20% 30%, rgba(197,138,69,.12), transparent 10rem),
    var(--surface); box-shadow: var(--shadow);
}
.bubble {
  --bubble-size: 110px;
  position: absolute; z-index: 1; width: var(--bubble-size); height: var(--bubble-size);
  display: grid; place-items: center; padding: 10px; border: 1px solid rgba(255,255,255,.78);
  border-radius: 50%; color: var(--text); background: radial-gradient(circle at 32% 25%, #fff8e9, #e9bd7e 75%);
  box-shadow: inset -5px -7px 14px rgba(137,78,28,.13), 0 8px 18px rgba(60,42,20,.12);
  font-size: clamp(9px, 1.5vw, 12px); font-weight: 700; line-height: 1.35; text-align: center;
  animation: float-bubble 4.5s ease-in-out infinite alternate;
  transition: opacity .18s ease, transform .18s ease; cursor: pointer;
}
body[data-theme="dark"] .bubble { color: #2c2117; }
.bubble:nth-child(3n) { animation-duration: 5.8s; }
.bubble.popping { opacity: 0; transform: scale(1.25); pointer-events: none; }
.bubble-field.paused .bubble { animation-play-state: paused; }
@keyframes float-bubble { from { translate: 0 7px; } to { translate: 0 -9px; } }
.snake-board {
  position: relative; width: 100%; aspect-ratio: 1; overflow: hidden;
  border: 1px solid var(--line); border-radius: 24px; background: var(--surface); box-shadow: var(--shadow);
}
.snake-board canvas { width: 100%; height: 100%; display: block; touch-action: none; }
.food-pill {
  position: absolute; z-index: 2; max-width: 42%; padding: 4px 7px; overflow: hidden;
  transform: translate(-50%, -50%); border: 1px solid #f5e0bb; border-radius: 999px;
  color: #432d1c; background: #f4d7a5; box-shadow: 0 2px 8px rgba(47,30,17,.18);
  font-size: clamp(7px, 1.5vw, 11px); font-weight: 800; line-height: 1.3; text-align: center;
  text-overflow: ellipsis; white-space: nowrap; pointer-events: none;
}
.game-overlay, .pause-overlay {
  position: absolute; z-index: 4; inset: 0; display: grid; place-items: center;
  padding: 18px; background: rgba(30, 24, 19, .57); backdrop-filter: blur(4px);
}
.game-receipt {
  width: min(100%, 390px); padding: 25px; border: 1px solid var(--line); border-radius: 22px;
  color: var(--text); background: var(--surface-raised); box-shadow: var(--shadow); text-align: center;
}
.game-receipt h2 { margin-bottom: 10px; }
.receipt-score { display: grid; gap: 0; margin: 14px; }
.receipt-score strong { color: var(--saffron); font-size: 48px; line-height: 1; }
.receipt-score span { color: var(--muted); font-size: 12px; }
.receipt-actions { justify-content: center; }
.pause-overlay { color: white; font-size: 28px; font-weight: 800; }
.direction-pad { display: grid; justify-items: center; gap: 4px; margin: 15px auto; }
.direction-pad > div { display: flex; gap: 4px; }
.direction-pad button {
  width: 54px; height: 48px; border: 1px solid var(--line); border-radius: 13px;
  background: var(--surface); color: var(--saffron); font-size: 23px; cursor: pointer;
  touch-action: manipulation;
}
.direction-pad button:active { background: var(--saffron-soft); }
.form-card { margin-bottom: 18px; }
.field-hint { margin-top: -7px; }
.install-card { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 18px 0; }
.profile-card { display: flex; align-items: center; gap: 16px; }
.profile-card h2, .profile-card p { margin-bottom: 5px; }
.avatar {
  width: 58px; height: 58px; flex: 0 0 58px; display: grid; place-items: center;
  border-radius: 50%; color: #fff7e8; background: var(--saffron); font-size: 25px; font-weight: 800;
}
.danger-card { margin-top: 18px; border-color: color-mix(in srgb, var(--danger) 40%, var(--line)); }
.auth-card form { display: grid; gap: 3px; }
.auth-links { display: flex; flex-wrap: wrap; gap: 18px; margin: 14px 0; }
.check-row { display: flex !important; grid-template-columns: 20px 1fr; align-items: flex-start; gap: 8px !important; }
.check-row input { width: 18px; min-height: 18px; margin: 2px 0; accent-color: var(--saffron); }
.full-width { width: 100%; }
.notice { padding: 12px; border-radius: 12px; background: var(--saffron-soft); color: var(--muted); font-size: 13px; }
.prose { line-height: 1.8; }
.prose p { color: var(--muted); }
.contact-links { margin-top: 20px; }
.site-footer {
  width: min(1050px, 100% - 36px); margin: 0 auto; padding: 20px 0 32px;
  display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;
  border-top: 1px solid var(--line); color: var(--muted); font-size: 12px;
}
.site-footer a { color: var(--saffron); }
#toastHost {
  position: fixed; z-index: 300; right: max(16px, env(safe-area-inset-right));
  bottom: max(16px, env(safe-area-inset-bottom)); display: grid; gap: 8px; max-width: min(400px, calc(100vw - 32px));
}
.toast {
  padding: 12px 16px; border: 1px solid var(--line); border-radius: 14px;
  color: var(--text); background: var(--surface-raised); box-shadow: var(--shadow);
  animation: toast-in .22s ease both;
}
@keyframes toast-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 760px) {
  .header-main { min-height: 70px; gap: 8px; }
  .brand { min-width: 0; }
  .brand small { display: none; }
  .brand strong { max-width: 150px; font-size: 13px; }
  .brand-mark { width: 39px; height: 39px; flex: 0 0 39px; }
  .header-controls { gap: 6px; }
  .mantra-picker { min-width: 0; max-width: 37vw; }
  .mantra-picker select { max-width: 37vw; padding: 7px 5px; font-size: 11px; }
  .icon-button, .more-menu summary { width: 37px; height: 37px; }
  .main-nav { width: 100%; padding: 0 12px; }
  .main-nav a { padding: 8px 10px; font-size: 12px; }
  .nav-account { display: none; }
  .sync-badge { text-align: center; }
  .page-wrap { margin-top: 24px; }
  .welcome-panel { min-height: 0; }
  .welcome-mark { width: 120px; height: 120px; flex-basis: 120px; margin: 0; }
  .welcome-mark span { font-size: 42px; }
  .welcome-mark::before { inset: 10px; }
  .welcome-mark::after { inset: 23px; }
  .stat-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 560px) {
  .header-main { width: calc(100% - 20px); }
  .brand strong { max-width: 105px; line-height: 1.15; }
  .brand-mark { width: 34px; height: 34px; flex-basis: 34px; font-size: 18px; }
  .mantra-picker { max-width: 34vw; }
  .mantra-picker select { max-width: 34vw; font-size: 10px; }
  .header-controls { gap: 4px; }
  .icon-button, .more-menu summary { width: 33px; height: 33px; font-size: 12px; }
  .theme-button { font-size: 17px; }
  .dashboard-grid, .chant-lower-grid, .game-cards { grid-template-columns: 1fr; }
  .welcome-panel { padding: 24px 20px; }
  .welcome-mark { display: none; }
  .welcome-panel h1 { font-size: 34px; }
  .card { padding: 19px; border-radius: 19px; }
  .chant-topline { align-items: flex-start; }
  .chant-topline .button { padding: 8px 10px; font-size: 12px; }
  .chant-stage { padding: 22px 10px; }
  .chant-hit-area { min-height: 440px; }
  .mala-ring { --ring-size: min(82vw, 320px); }
  .bead { width: 6px; height: 6px; margin: -3px; }
  .mini-stat { padding: 12px; }
  .mini-stat strong { font-size: 20px; }
  .game-toolbar { flex-wrap: wrap; gap: 9px 14px; }
  .toolbar-actions { width: 100%; margin-left: 0; }
  .game-card { min-height: 245px; }
  .install-card { align-items: flex-start; flex-direction: column; }
  .site-footer { justify-content: flex-start; flex-direction: column; gap: 6px; }
}
@media (max-width: 370px) {
  .brand strong { max-width: 83px; font-size: 11px; }
  .mantra-picker span { display: none; }
  .mantra-picker select { max-width: 31vw; }
  .main-nav { gap: 2px; }
  .main-nav a { padding-inline: 8px; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }
}
```

## `supabase/schema.sql`

Run this in the Supabase SQL editor. Chanting events, game sessions, timer sessions, and settings use separate tables. Row-level security limits access to the authenticated owner.

```sql
create table if not exists public.chant_events (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  mantra text not null check (char_length(mantra) between 1 and 240),
  created_at timestamptz not null,
  timezone text not null default 'UTC',
  local_date date not null,
  session_id uuid not null
);

create index if not exists chant_events_owner_created_idx
  on public.chant_events(user_id, created_at desc);

create table if not exists public.game_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  game text not null check (game in ('bubble', 'snake')),
  score integer not null default 0 check (score >= 0),
  mantra text not null check (char_length(mantra) between 1 and 240),
  started_at timestamptz not null,
  ended_at timestamptz,
  duration_ms bigint not null default 0 check (duration_ms >= 0),
  result text
);

create index if not exists game_sessions_owner_started_idx
  on public.game_sessions(user_id, started_at desc);

create table if not exists public.timer_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  mode text not null check (mode in ('up', 'down')),
  duration_ms bigint not null check (duration_ms >= 0),
  started_at timestamptz not null,
  ended_at timestamptz not null,
  result text
);

create index if not exists timer_sessions_owner_started_idx
  on public.timer_sessions(user_id, started_at desc);

create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.chant_events enable row level security;
alter table public.game_sessions enable row level security;
alter table public.timer_sessions enable row level security;
alter table public.user_settings enable row level security;

create policy "owners can read their chant events"
  on public.chant_events for select to authenticated
  using (auth.uid() = user_id);
create policy "owners can insert their chant events"
  on public.chant_events for insert to authenticated
  with check (auth.uid() = user_id);
create policy "owners can update their chant events"
  on public.chant_events for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create policy "owners can delete their chant events"
  on public.chant_events for delete to authenticated
  using (auth.uid() = user_id);

create policy "owners can read their game sessions"
  on public.game_sessions for select to authenticated
  using (auth.uid() = user_id);
create policy "owners can insert their game sessions"
  on public.game_sessions for insert to authenticated
  with check (auth.uid() = user_id);
create policy "owners can update their game sessions"
  on public.game_sessions for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create policy "owners can delete their game sessions"
  on public.game_sessions for delete to authenticated
  using (auth.uid() = user_id);

create policy "owners can read their timer sessions"
  on public.timer_sessions for select to authenticated
  using (auth.uid() = user_id);
create policy "owners can insert their timer sessions"
  on public.timer_sessions for insert to authenticated
  with check (auth.uid() = user_id);
create policy "owners can update their timer sessions"
  on public.timer_sessions for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create policy "owners can delete their timer sessions"
  on public.timer_sessions for delete to authenticated
  using (auth.uid() = user_id);

create policy "owners can read their settings"
  on public.user_settings for select to authenticated
  using (auth.uid() = user_id);
create policy "owners can insert their settings"
  on public.user_settings for insert to authenticated
  with check (auth.uid() = user_id);
create policy "owners can update their settings"
  on public.user_settings for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create policy "owners can delete their settings"
  on public.user_settings for delete to authenticated
  using (auth.uid() = user_id);
```

## `supabase/functions/delete-account/index.ts`

This function uses the service-role secret **server-side only**. Do not put that secret in a `VITE_` variable or frontend code.

```ts
import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": Deno.env.get("ALLOWED_ORIGIN") ?? "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

Deno.serve(async (request: Request) => {
  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed" }), {
      status: 405,
      headers: corsHeaders
    });
  }

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 401,
      headers: corsHeaders
    });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

  if (!supabaseUrl || !anonKey || !serviceRoleKey) {
    return new Response(JSON.stringify({ error: "Server configuration is incomplete" }), {
      status: 500,
      headers: corsHeaders
    });
  }

  const userClient = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
    auth: { persistSession: false, autoRefreshToken: false }
  });

  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData.user) {
    return new Response(JSON.stringify({ error: "Invalid session" }), {
      status: 401,
      headers: corsHeaders
    });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });

  const { error: deleteError } = await adminClient.auth.admin.deleteUser(userData.user.id);
  if (deleteError) {
    return new Response(JSON.stringify({ error: "Account deletion failed" }), {
      status: 500,
      headers: corsHeaders
    });
  }

  return new Response(JSON.stringify({ deleted: true }), {
    status: 200,
    headers: corsHeaders
  });
});
```

## Run it

1. Save the files using the structure above.
2. Run `npm install`, then `npm run dev`.
3. Open the localhost URL Vite prints. Guest data is stored in IndexedDB; chanting remains usable offline after the shell has been cached.
4. For cloud accounts and cross-device sync:
   - Create a Supabase project and run `supabase/schema.sql`.
   - Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
   - Configure Supabase Auth email settings and redirect URLs for your local and production sites.
   - Deploy the account-deletion function with the Supabase CLI. Set `SUPABASE_SERVICE_ROLE_KEY` as a Supabase function secret, not as a frontend environment variable.
   - Restart Vite after changing `.env`.
5. Run `npm run build` for a production build. PWA installation requires HTTPS in deployment; localhost is also treated as a secure context by modern browsers.

The source intentionally does not invent an email address or WhatsApp number. The contact page includes clickable Instagram and YouTube links for **Dinesh Suthar**.
