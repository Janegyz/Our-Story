// Cloud sync for the love book 💌 (Google Firestore)
// Uses the Firebase v10 compat CDN build. Activates only when
// firebase-config.js has been filled in by the owner.
(function () {
  "use strict";

  const cfg = window.FIREBASE_CONFIG || {};
  const configured = Boolean(cfg.apiKey && cfg.projectId);

  let db = null;
  let unsub = null;

  async function init() {
    if (!configured) return false;
    if (db) return true;
    await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
    await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js");
    firebase.initializeApp(cfg);
    db = firebase.firestore();
    return true;
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = () => reject(new Error("failed to load " + src));
      document.head.appendChild(s);
    });
  }

  // Push a letter to the cloud
  async function pushLetter(letter) {
    await init();
    if (!db) throw new Error("cloud not configured");
    await db.collection("letters").doc(String(letter.time)).set({
      from: letter.from,
      to: letter.to,
      message: letter.message,
      time: letter.time,
    });
  }

  // Merge a cloud letter into the local notebook (no duplicates)
  function mergeLetter(letter) {
    let letters = [];
    try {
      letters = JSON.parse(localStorage.getItem(window.LOVE_STORAGE_KEY)) || [];
    } catch {}
    if (!letters.some((l) => l.time === letter.time)) {
      letters.push(letter);
      letters.sort((a, b) => a.time - b.time);
      localStorage.setItem(window.LOVE_STORAGE_KEY, JSON.stringify(letters));
      return true; // newly added
    }
    return false;
  }

  // Subscribe to all letters in the cloud; callback(newLettersAddedCount)
  async function subscribeLetters(onChange) {
    const ok = await init();
    if (!ok || !db) return false;
    if (unsub) unsub();
    unsub = db.collection("letters").onSnapshot((snap) => {
      let added = 0;
      snap.forEach((doc) => {
        if (mergeLetter(doc.data())) added++;
      });
      onChange(added);
    });
    return true;
  }

  window.LoveCloud = {
    configured,
    init,
    pushLetter,
    subscribeLetters,
  };
})();
