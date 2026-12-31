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

// ---- Moments book (page-turn photo book) ----
const MOMENTS = [
  { src: "images/moments/6174774950347084796.jpg", cap: "Wherever we stand together feels like home 🏠♥" },
  { src: "images/moments/6174774950347084801.jpg", cap: "The sun sets, but we don't 🌅 — us at our first beach" },
  { src: "images/moments/6174774950347084765.jpg", cap: "Roses because you deserve flowers on every ordinary day 🌹" },
  { src: "images/moments/6174774950347084764.jpg", cap: "One year down, forever to go 🎀 Happy Anniversary, my love" },
  { src: "images/moments/6174774950347084773.jpg", cap: "Every door is better when we walk through it side by side ✨" },
  { src: "images/moments/6174774950347084761.jpg", cap: "Merry first Christmas, my favourite person 🎄 — 祝你圣诞快乐" },
  { src: "images/moments/6174774950347084760.jpg", cap: "One of a thousand smiles you gave me 😊" },
  { src: "images/moments/6174774950347084762.jpg", cap: "小小的一刻，大大的幸福 💕" },
  { src: "images/moments/6174774950347084763.jpg", cap: "You, mid-laugh — my favourite view in the world 😍" },
  { src: "images/moments/6174774950347084766.jpg", cap: "Happiness is this exact moment, with you 💖" },
  { src: "images/moments/6174774950347084767.jpg", cap: "Some memories just feel warm 🌤" },
  { src: "images/moments/6174774950347084768.jpg", cap: "If I could re-live one day, it'd be this one 🔄❤" },
  { src: "images/moments/6174774950347084769.jpg", cap: "我们的小日子，慢慢过 🥰" },
  { src: "images/moments/6174774950347084770.jpg", cap: "Proof that my best days all include you 📸" },
  { src: "images/moments/6174774950347084771.jpg", cap: "A memory I keep in my pocket 🌸" },
  { src: "images/moments/6174774950347084772.jpg", cap: "The world is nicer through your eyes 👀💫" },
  { src: "images/moments/6174774950347084774.jpg", cap: "Keep this one — we'll show it to our future selves 🥹" },
  { src: "images/moments/6174774950347084775.jpg", cap: "Sweet like the day we took this 🍬" },
  { src: "images/moments/6174774950347084776.jpg", cap: "你笑起来的时候，全世界都亮了 ✨" },
  { src: "images/moments/6174774950347084777.jpg", cap: "Just us, being us — my favourite thing 🫶" },
  { src: "images/moments/6174774950347084778.jpg", cap: "Another page in our forever book 📖" },
  { src: "images/moments/6174774950347084779.jpg", cap: "I'd pick this moment a hundred times over 💯" },
  { src: "images/moments/6174774950347084780.jpg", cap: "87 + 13 = 100, and this photo proves it 💗" },
  { src: "images/moments/6174774950347084781.jpg", cap: "Little moments, big love 🌷" },
  { src: "images/moments/6174774950347084782.jpg", cap: "Held, happy, home 💞" },
  { src: "images/moments/6174774950347084783.jpg", cap: "The kind of day I want on repeat 🔁💕" },
  { src: "images/moments/6174774950347084784.jpg", cap: "You make ordinary feel like magic 🪄" },
  { src: "images/moments/6174774950347084785.jpg", cap: "我的心事，都是你 💌" },
  { src: "images/moments/6174774950347084786.jpg", cap: "Some smiles are worth the whole album 😁" },
  { src: "images/moments/6174774950347084787.jpg", cap: "Collecting days with you like treasures 🗃❤" },
  { src: "images/moments/6174774950347084788.jpg", cap: "Look how happy we are — let's always be this 🥲❤" },
  { src: "images/moments/6174774950347084789.jpg", cap: "A soft moment for a soft heart 🍑" },
  { src: "images/moments/6174774950347084790.jpg", cap: "This one lives in my heart rent-free 🏠💗" },
  { src: "images/moments/6174774950347084791.jpg", cap: "The best things are captured by accident 📷" },
  { src: "images/moments/6174774950347084792.jpg", cap: "陪你走过的每一段路，都值得 🛤" },
  { src: "images/moments/6174774950347084793.jpg", cap: "Your hand fits mine just right 🤝❤" },
  { src: "images/moments/6174774950347084794.jpg", cap: "Sunshine follows you everywhere ☀️" },
  { src: "images/moments/6174774950347084795.jpg", cap: "Documented proof: we're cute 📝😎" },
  { src: "images/moments/6174774950347084797.jpg", cap: "Moments like this are why memories exist ✨" },
  { src: "images/moments/6174774950347084798.jpg", cap: "Keep scrolling, our story gets better 📚" },
  { src: "images/moments/6174774950347084799.jpg", cap: "You + me = my favourite equation ➕" },
  { src: "images/moments/6174774950347084800.jpg", cap: "如果时间可以停在这一刻 ⏸️💕" },
  { src: "images/moments/6174774950347084802.jpg", cap: "Every page of us, I never want to end 📃" },
  { src: "images/moments/6174774950347084803.jpg", cap: "Sweetest person I know — and it's documented 🍭" },
  { src: "images/moments/6174774950347084804.jpg", cap: "We didn't take enough photos that day — let's go back 🚶‍♂️🚶‍♀️" },
  { src: "images/moments/6174774950347084805.jpg", cap: "This is what 'us' looks like 💑💗" },
  { src: "images/moments/6174774950347084806.jpg", cap: "Last page — for now. The book keeps writing itself 🖤 The rest is still unwritten ✍️" },
];

const book = document.getElementById("book");
const page = document.getElementById("page");
const pageImg = document.getElementById("page-img");
const pageCap = document.getElementById("page-caption");
const pageNum = document.getElementById("page-num");
const btnPrev = document.getElementById("book-prev");
const btnNext = document.getElementById("book-next");
let current = 0;
let animating = false;

function render() {
  const m = MOMENTS[current];
  pageImg.src = m.src;
  pageCap.textContent = m.cap;
  pageNum.textContent = (current + 1) + " / " + MOMENTS.length;
}

function turn(dir) {
  if (animating) return;
  animating = true;
  page.classList.add("turning");
  setTimeout(() => {
    current = (current + dir + MOMENTS.length) % MOMENTS.length;
    render();
    page.classList.remove("turning");
    animating = false;
  }, 280);
}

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
pageImg.onerror = function () {
  this.style.display = "none";
};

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
  if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) {
    return { configured: false };
  }
  const url = "https://api.emailjs.com/api/v1.0/email/send";
  const payload = {
    service_id: EMAILJS.serviceId,
    template_id: EMAILJS.templateId,
    user_id: EMAILJS.publicKey,
    template_params: {
      from_name: letter.from,
      to_name: letter.to,
      message: letter.message,
      // send a copy to both partners
      to_email: LOVE_EMAILS[letter.to],
      reply_to_email: LOVE_EMAILS[letter.from],
      cc_email: LOVE_EMAILS[letter.from] + "," + LOVE_EMAILS[letter.to],
    },
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("EmailJS error " + res.status);
  return { configured: true };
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

  sendBtn.disabled = true;
  statusEl.textContent = "sending… ✉️";
  statusEl.className = "status";

  let emailed = false;
  try {
    const result = await sendEmail(letter);
    emailed = result.configured;
  } catch (err) {
    console.error(err);
  }

  const letters = loadLetters();
  letters.push(letter);
  saveLetters(letters);
  showLetters();
  formText.value = "";

  statusEl.className = "status ok";
  statusEl.textContent = emailed
    ? "sent to both inboxes 💌 (check spam folder just in case)"
    : "saved to our love book 💌 — email sending needs a quick one-time setup (see the note beside the site files)";
  sendBtn.disabled = false;
});

showLetters();
