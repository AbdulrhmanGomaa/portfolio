// Game layer: boot screen, XP/levels, achievements, sound and card tilt.
// Progress lives in localStorage; everything still works (unsaved) if storage is blocked.
const $ = s => document.querySelector(s);
const XP_PER_LEVEL = 100;

const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} },
};

const state = store.get("ag-game", {xp: 0, seen: [], worlds: [], places: [], videos: 0, trophies: [], sound: true});
const save = () => store.set("ag-game", state);

// ---------- sound (tiny synth, no files) ----------
let audio;
function tone(freq, time = 0, length = .09, type = "square", volume = .05) {
  if (!state.sound) return;
  try {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  const osc = audio.createOscillator(), gain = audio.createGain(), at = audio.currentTime + time;
  osc.type = type; osc.frequency.setValueAtTime(freq, at);
  gain.gain.setValueAtTime(volume, at); gain.gain.exponentialRampToValueAtTime(.0001, at + length);
  osc.connect(gain).connect(audio.destination); osc.start(at); osc.stop(at + length);
  } catch {} // the hosting frame may refuse audio
}
const sfx = {
  hover: () => tone(880, 0, .04, "square", .015),
  open: () => { tone(523); tone(784, .07); },
  xp: () => { tone(988, 0, .06); tone(1319, .06, .1); },
  level: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .09, .16)),
  trophy: () => [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .07, .14, "triangle", .07)),
  start: () => [262, 330, 392, 523, 659].forEach((f, i) => tone(f, i * .06, .12)),
};

// ---------- achievements ----------
const trophies = [
  {id: "start", icon: "🎮", name: "Player One", text: "Pressed start."},
  {id: "first", icon: "⭐", name: "First Quest", text: "Opened your first project."},
  {id: "five", icon: "🧭", name: "Explorer", text: "Opened 5 projects."},
  {id: "fifteen", icon: "🗺️", name: "Adventurer", text: "Opened 15 projects."},
  {id: "all", icon: "👑", name: "Completionist", text: "Opened every project."},
  {id: "worlds", icon: "🌍", name: "World Traveler", text: "Visited every category."},
  {id: "cinema", icon: "🎬", name: "Cinephile", text: "Played 5 videos."},
  {id: "lore", icon: "📜", name: "Lore Keeper", text: "Read the About section."},
  {id: "boss", icon: "🐉", name: "Final Boss", text: "Reached the contact screen."},
  {id: "secret", icon: "🕹️", name: "Cheat Code", text: "Entered the Konami code."},
];

function toast(icon, title, text, kind = "") {
  const node = document.createElement("div");
  node.className = `toast ${kind}`;
  node.innerHTML = `<span class="toast-icon"></span><span><b></b><small></small></span>`;
  node.querySelector(".toast-icon").textContent = icon;
  node.querySelector("b").textContent = title;
  node.querySelector("small").textContent = text;
  $("#toasts").append(node);
  while ($("#toasts").children.length > 3) $("#toasts").firstElementChild.remove();
  setTimeout(() => node.classList.add("out"), 3200);
  setTimeout(() => node.remove(), 3700);
}

function unlock(id) {
  if (state.trophies.includes(id)) return;
  state.trophies.push(id); save();
  const t = trophies.find(t => t.id === id);
  toast(t.icon, `Achievement unlocked: ${t.name}`, t.text, "gold");
  sfx.trophy();
  renderTrophies();
}

// ---------- XP ----------
function level() { return Math.floor(state.xp / XP_PER_LEVEL) + 1; }
function renderHud() {
  $("#lv").textContent = level();
  $("#xpbar").style.width = `${state.xp % XP_PER_LEVEL}%`;
  $("#found").textContent = state.seen.length;
  $("#sound").textContent = state.sound ? "🔊" : "🔈";
  $("#sound").setAttribute("aria-pressed", String(state.sound));
  for (const card of document.querySelectorAll(".card")) card.classList.toggle("seen", state.seen.includes(card.dataset.id));
}
function gain(amount, reason) {
  const before = level();
  state.xp += amount; save();
  toast("✦", `+${amount} XP`, reason, "xp");
  sfx.xp();
  if (level() > before) {
    setTimeout(() => { toast("⬆", `Level up! LV ${level()}`, "Keep exploring.", "level"); sfx.level(); burst(); }, 350);
  }
  renderHud();
}

function burst() {
  const colors = ["#e2fa82", "#ffffff", "#7ad7ff", "#ff8ad8"];
  for (let i = 0; i < 40; i++) {
    const bit = document.createElement("i");
    bit.className = "confetti";
    bit.style.left = `${50 + (Math.random() - .5) * 30}vw`;
    bit.style.background = colors[i % colors.length];
    bit.style.setProperty("--x", `${(Math.random() - .5) * 80}vw`);
    bit.style.setProperty("--r", `${Math.random() * 720}deg`);
    bit.style.animationDelay = `${Math.random() * .15}s`;
    document.body.append(bit);
    setTimeout(() => bit.remove(), 1800);
  }
}

function renderTrophies() {
  $("#trophy-list").replaceChildren(...trophies.map(t => {
    const li = document.createElement("li");
    const got = state.trophies.includes(t.id);
    li.className = got ? "got" : "";
    li.innerHTML = `<span class="t-icon"></span><span><b></b><small></small></span>`;
    li.querySelector(".t-icon").textContent = got ? t.icon : "🔒";
    li.querySelector("b").textContent = got || t.id !== "secret" ? t.name : "???";
    li.querySelector("small").textContent = got || t.id !== "secret" ? t.text : "A secret, old-school input.";
    return li;
  }));
  $("#trophies").dataset.count = `${state.trophies.length}/${trophies.length}`;
}

// ---------- events from the portfolio ----------
const totalProjects = Number($("#stat-projects").textContent) || 36;
$("#total").textContent = totalProjects;

document.addEventListener("project:open", ({detail: project}) => {
  sfx.open();
  if (state.seen.includes(project.id)) return;
  state.seen.push(project.id);
  gain(25, `Discovered “${project.name}”`);
  const n = state.seen.length;
  if (n >= 1) unlock("first");
  if (n >= 5) unlock("five");
  if (n >= 15) unlock("fifteen");
  if (n >= totalProjects) unlock("all");
});

document.addEventListener("projects:render", ({detail: group}) => {
  renderHud();
  bindCards();
  if (group === "All" || state.worlds.includes(group) || $("#hud").hidden) return;
  state.worlds.push(group);
  gain(10, `Entered world: ${group}`);
  if (state.worlds.length >= document.querySelectorAll("#filters button").length - 1) unlock("worlds");
});

document.addEventListener("play", event => {
  if (!event.target.closest?.("#project-media")) return;
  state.videos++; save();
  if (state.videos >= 5) unlock("cinema");
}, true);

const places = {about: ["lore", 15, "Found the lore"], contact: ["boss", 20, "Reached the final screen"], services: [null, 10, "Unlocked the skill tree"]};
const placeWatcher = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const id = entry.target.id;
    if (!entry.isIntersecting || state.places.includes(id) || $("#hud").hidden) continue;
    state.places.push(id);
    const [trophy, xp, why] = places[id];
    gain(xp, why);
    if (trophy) unlock(trophy);
  }
}, {threshold: .4});
for (const id of Object.keys(places)) placeWatcher.observe(document.getElementById(id));

// ---------- card tilt + hover blip ----------
const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
function bindCards() {
  if (!fine) return;
  for (const card of document.querySelectorAll(".card:not([data-tilt])")) {
    card.dataset.tilt = "";
    card.addEventListener("mouseenter", sfx.hover);
    if (calm) continue;
    card.addEventListener("mousemove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-4px)`;
      card.style.setProperty("--gx", `${(x + .5) * 100}%`);
      card.style.setProperty("--gy", `${(y + .5) * 100}%`);
    });
    card.addEventListener("mouseleave", () => { card.style.transform = ""; });
  }
}

// ---------- Konami code ----------
const code = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let typed = [];
addEventListener("keydown", e => {
  typed = [...typed, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-code.length);
  if (typed.join() === code.join()) {
    document.documentElement.classList.toggle("rainbow");
    burst(); unlock("secret");
  }
});

// ---------- HUD buttons ----------
$("#sound").addEventListener("click", () => { state.sound = !state.sound; save(); renderHud(); sfx.xp(); });
$("#trophies").addEventListener("click", () => { renderTrophies(); $("#trophy-room").showModal(); sfx.open(); });

// ---------- boot screen ----------
function startGame() {
  try { sessionStorage.setItem("ag-booted", "1"); } catch {}
  $("#boot").classList.add("gone");
  setTimeout(() => { $("#boot").hidden = true; }, 600);
  $("#hud").hidden = false;
  sfx.start();
  unlock("start");
  renderHud();
}
let booted = false;
try { booted = sessionStorage.getItem("ag-booted") === "1"; } catch {}
if (booted) { $("#hud").hidden = false; }
else {
  $("#boot").hidden = false;
  document.documentElement.classList.add("booting");
  $("#start").addEventListener("click", () => { document.documentElement.classList.remove("booting"); startGame(); });
  addEventListener("keydown", function enter(e) {
    if (e.key !== "Enter" || $("#boot").hidden) return;
    removeEventListener("keydown", enter);
    $("#start").click();
  });
}
renderHud();
renderTrophies();
bindCards();
