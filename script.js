// ============================================================
//  Us — Jun Yong ♥ Jane
// ============================================================

// ---- Days together (since 30 Oct 2025) ----
const ANNIVERSARY = new Date("2025-10-30T00:00:00");

function updateCounter() {
  const diff = Date.now() - ANNIVERSARY.getTime();
  const s = Math.max(0, Math.floor(diff / 1000));
  document.getElementById("days-count").textContent = Math.floor(s / 86400);
  document.getElementById("c-hours").textContent = Math.floor(s / 3600) % 24;
  document.getElementById("c-mins").textContent = Math.floor(s / 60) % 60;
  document.getElementById("c-secs").textContent = s % 60;
}
updateCounter();
setInterval(updateCounter, 1000);

// ---- Moments albums (page-turn photo books) ----
const ALBUMS = {
  selfies: [
    { src: "images/moments/selfies/01.jpg", cap: "The first of many selfies together 🤳 my favourite person" },
    { src: "images/moments/selfies/02.jpg", cap: "You + me + one small screen = happiness 💕" },
    { src: "images/moments/selfies/03.jpg", cap: "每一次和你自拍，都觉得好幸福 😊" },
    { src: "images/moments/selfies/04.jpg", cap: "Same angle, same smile, endless love ♾️" },
    { src: "images/moments/selfies/05.jpg", cap: "Stitch mode: ON, missing you: OFF 💙" },
    { src: "images/moments/selfies/06.jpg", cap: "The weird ones are always the best ones 😜 — 独家珍藏版" },
    { src: "images/moments/selfies/07.jpg", cap: "Christmas selfies hit different when it's with you 🎄✨" },
  ],
  photos: [
    { src: "images/moments/photos/01.jpg", cap: "Just us, side by side — my favourite place to be 🏠♥" },
    { src: "images/moments/photos/02.jpg", cap: "安静地站在一起，就是最好的时光 💗" },
    { src: "images/moments/photos/03.jpg", cap: "Two hearts, one photo, zero words needed 🫶" },
    { src: "images/moments/photos/04.jpg", cap: "Every photo with you belongs in a frame 🖼️" },
    { src: "images/moments/photos/05.jpg", cap: "你靠在我肩膀的样子，我永远记得 ✨" },
    { src: "images/moments/photos/06.jpg", cap: "Caught being cute again — it's a habit now 😌" },
    { src: "images/moments/photos/07.jpg", cap: "Some photos just feel warm 🌤️" },
    { src: "images/moments/photos/08.jpg", cap: "Documented proof: we're adorable 📸💯" },
    { src: "images/moments/photos/09.jpg", cap: "Silly hats, serious love 🎩❤️" },
    { src: "images/moments/photos/10.jpg", cap: "A zoo full of animals, and I only had eyes for you 🦑" },
    { src: "images/moments/photos/11.jpg", cap: "The sun set, but we didn't — our first beach 🌅" },
    { src: "images/moments/photos/12.jpg", cap: "First adventure out there together — same door, same direction ✈️" },
    { src: "images/moments/photos/13.jpg", cap: "Merry first Christmas, my favourite person 🎄 祝你圣诞快乐" },
    { src: "images/moments/photos/14.jpg", cap: "14 Feb — the first Valentine's that officially counted 🌹" },
    { src: "images/moments/photos/15.jpg", cap: "One year of loving you, celebrated just right 🎀" },
    { src: "images/moments/photos/16.jpg", cap: "Anniversary blooms for my forever Valentine 💐" },
  ],
  others: [
    { src: "images/moments/others/01.jpg", cap: "Stitch says hi 💙 our first little blue moment" },
    { src: "images/moments/others/02.jpg", cap: "拍立得的样子，就是爱情的模样 🏼" },
    { src: "images/moments/others/03.jpg", cap: "A heart made of two hands — ours 🫶" },
    { src: "images/moments/others/04.jpg", cap: "The little moments in between — my POV, always you 👀💕" },
    { src: "images/moments/others/05.jpg", cap: "You teaching me, me pretending to listen 😌📚 — 最好的老师" },
    { src: "images/moments/others/06.jpg", cap: "Matriculation + 4.0 + you = my best chapter yet 🎓" },
    { src: "images/moments/others/07.jpg", cap: "Where the flirting all began 😏 那时候的心动，现在还是" },
    { src: "images/moments/others/08.jpg", cap: "Concert nights are better with you in the crowd 🎛️" },
    { src: "images/moments/others/09.jpg", cap: "Haidilao date — you feed me well, in every way 🍲❤️" },
    { src: "images/moments/others/10.jpg", cap: "Round two, because one is never enough 😂🍜" },
    { src: "images/moments/others/11.jpg", cap: "Celebrating your birthday = my favourite annual event 🎂" },
    { src: "images/moments/others/12.jpg", cap: "The drum beats, my heart beats faster — all for you 🥁💘" },
  ],
};

const book = document.getElementById("book");
const page = document.getElementById("page");
const pageImg = document.getElementById("page-img");
const pageCap = document.getElementById("page-caption");
const pageNum = document.getElementById("page-num");
const btnPrev = document.getElementById("book-prev");
const btnNext = document.getElementById("book-next");
const albumTabs = document.getElementById("album-tabs");
let currentAlbum = "selfies";
let current = 0;
let animating = false;

function render() {
  const m = ALBUMS[currentAlbum][current];
  pageImg.style.display = "";
  pageImg.src = m.src;
  pageCap.textContent = m.cap;
  pageNum.textContent = (current + 1) + " / " + ALBUMS[currentAlbum].length;
}

function turn(dir) {
  if (animating) return;
  animating = true;
  page.classList.add("turning");
  setTimeout(() => {
    current = (current + dir + ALBUMS[currentAlbum].length) % ALBUMS[currentAlbum].length;
    render();
    page.classList.remove("turning");
    animating = false;
  }, 280);
}

function switchAlbum(album) {
  if (animating || album === currentAlbum) return;
  animating = true;
  page.classList.add("turning");
  document.querySelectorAll(".album-tab").forEach((t) =>
    t.classList.toggle("active", t.dataset.album === album)
  );
  setTimeout(() => {
    currentAlbum = album;
    current = 0;
    render();
    page.classList.remove("turning");
    animating = false;
  }, 280);
}

albumTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".album-tab");
  if (tab) switchAlbum(tab.dataset.album);
});

book.addEventListener("click", (e) => {
  if (e.target.closest(".book-btn")) return;
  turn(1);
});
btnNext.addEventListener("click", () => turn(1));
btnPrev.addEventListener("click", () => turn(-1));
// keyboard arrows
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") turn(1);
  if (e.key === "ArrowLeft") turn(-1);
});

// first image
render();


// ============================================================
//  Letters 💌 (saved on this device + optional email via EmailJS)
// ============================================================
// Email delivery uses EmailJS (free tier at emailjs.com).
// 1. Create an account, add an email service + a template
//    with the variables {{from_name}}, {{to_name}}, {{message}}
// 2. Fill in the three values below:
const EMAILJS = {
  serviceId: "",   // e.g. "service_xxxxxxx"
  templateId: "",  // e.g. "template_xxxxxxx"
  publicKey: "",   // e.g. "abcdefghijklmnop"
};
const LOVE_EMAILS = {
  "Jun Yong": "junyonglow@gmail.com",
  "Jane": "janegohyizing@gmail.com",
};
const STORAGE_KEY = "love-letters-jy-yz";
window.LOVE_STORAGE_KEY = STORAGE_KEY;

const formFrom = document.getElementById("letter-from");
const formTo = document.getElementById("letter-to");
const formText = document.getElementById("letter-text");
const sendBtn = document.getElementById("send-btn");
const statusEl = document.getElementById("letter-status");
const sentBox = document.getElementById("letters-sent");

// quick pick chips fill the textarea
document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    formText.value = chip.dataset.msg;
    formText.focus();
  });
});

function loadLetters() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLetters(letters) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(letters));
}

function showLetters() {
  const letters = loadLetters();
  sentBox.innerHTML = "";
  if (letters.length === 0) {
    sentBox.innerHTML = '<p class="intro" style="margin:0 auto">no letters yet — be the first to write one 💌</p>';
    return;
  }
  letters.slice().reverse().forEach((l) => {
    const div = document.createElement("div");
    div.className = "note";
    const head = document.createElement("div");
    head.className = "note-head";
    head.textContent = l.from + " → " + l.to + " ♥";
    const msg = document.createElement("div");
    msg.className = "note-msg";
    msg.textContent = l.message;
    const time = document.createElement("div");
    time.className = "note-time";
    time.textContent = new Date(l.time).toLocaleString();
    div.append(head, msg, time);
    sentBox.appendChild(div);
  });
}

async function sendEmail(letter) {
  // Letters are stored on-device; "share link" lets the other partner
  // import them on their device. No server needed.
  return { recorded: true };
}

// ---- Shareable letter links ----
// A letter is encoded into the URL hash so the other partner can open
// the link and the letter is added to their notebook automatically.
function encodeLetter(letter) {
  return "#" + btoa(unescape(encodeURIComponent(JSON.stringify(letter))));
}

function importLetterFromHash() {
  if (!location.hash || location.hash.length < 10) return null;
  try {
    const letter = JSON.parse(decodeURIComponent(escape(atob(location.hash.slice(1)))));
    if (!letter || !letter.from || !letter.message) return null;
    const letters = loadLetters();
    // skip if already imported
    if (letters.some((l) => l.time === letter.time)) return null;
    letters.push(letter);
    saveLetters(letters);
    return letter;
  } catch {
    return null;
  }
}

sendBtn.addEventListener("click", async () => {
  const message = formText.value.trim();
  if (!message) {
    statusEl.textContent = "write a little something first 🥺";
    statusEl.className = "status err";
    return;
  }
  const letter = {
    from: formFrom.value,
    to: formTo.value,
    message,
    time: Date.now(),
  };

  const letters = loadLetters();
  letters.push(letter);
  saveLetters(letters);
  showLetters();
  formText.value = "";

  // upload to the cloud so the other partner sees it too
  let clouded = false;
  if (window.LoveCloud) {
    sendBtn.disabled = true;
    statusEl.textContent = "uploading to our cloud… ☁️";
    statusEl.className = "status";
    try {
      await window.LoveCloud.pushLetter(letter);
      clouded = true;
    } catch (err) {
      console.error(err);
    }
    sendBtn.disabled = false;
  }

  if (clouded) {
    statusEl.className = "status ok";
    statusEl.textContent = "saved to our love book & uploaded to the cloud ☁️💌";
    return;
  }

  // cloud unavailable — fall back to the shareable link
  const shareUrl = location.origin + location.pathname + encodeLetter(letter);
  statusEl.className = "status ok";
  statusEl.textContent = "";
  const link = document.createElement("a");
  link.href = shareUrl;
  link.textContent =
    "saved to our love book 💌 — cloud not set up yet, link copied, send it to " +
    (letter.to === "Jun Yong" ? "Jun Yong 💙" : "Jane 💗") + " 👇";
  link.style.wordBreak = "break-all";
  statusEl.appendChild(link);
  const copyBtn = document.getElementById("copy-link-btn");
  if (copyBtn) copyBtn.dataset.url = shareUrl;
});

// copy share link button
const copyBtn = document.getElementById("copy-link-btn");
if (copyBtn) {
  copyBtn.addEventListener("click", async () => {
    const url = copyBtn.dataset.url;
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      copyBtn.textContent = "link copied ♥";
      setTimeout(() => (copyBtn.textContent = "copy letter link 🔗"), 2000);
    } catch {
      // clipboard blocked — select the link text as fallback
      const range = document.createRange();
      range.selectNode(statusEl.querySelector("a"));
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  });
}

// check for an imported letter when the page loads
const imported = importLetterFromHash();
if (imported) {
  showLetters();
  history.replaceState(null, "", location.pathname);
  const statusEl2 = document.getElementById("letter-status");
  statusEl2.className = "status ok";
  statusEl2.textContent = "a letter from " + imported.from + " was added to your love book 💌";
}

showLetters();

// ---- live cloud sync ----
// When the cloud is configured, listen for new letters and show them
// automatically (also while the page is open).
if (window.LoveCloud) {
  window.LoveCloud.subscribeLetters((added) => {
    if (added > 0) {
      showLetters();
      const statusEl3 = document.getElementById("letter-status");
      if (statusEl3 && !statusEl3.textContent) {
        statusEl3.className = "status ok";
        statusEl3.textContent =
          added === 1
            ? "a new letter arrived 💌"
            : added + " new letters arrived 💌";
      }
    }
  });
}
