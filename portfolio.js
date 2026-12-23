const projects = [
  {id:"french-short", name:"French Short — Le verbe faire", group:"Motion & Video", type:"Educational reel · 1:28", copy:"One verb, ten everyday expressions. I cut this vertical lesson in Premiere Pro and animated the French phrases and Arabic meanings in After Effects. Timed highlights and picture inserts help viewers follow each example.", videos:["french-short"]},
  {id:"golden-calf", name:"The Golden Calf", group:"Motion & Video", type:"Animated story short · 1:45", copy:"A vertical 2D cartoon retelling the story of Musa and the golden calf, with illustrated characters, animated English captions and Arabic subtitles.", videos:["golden-calf"]},
  {id:"al-sunabihi", name:"Al-Sunabihi", group:"Motion & Video", type:"Historical storytelling · 2:14", copy:"A vertical story about Al-Sunabihi’s journey from Yemen to Madinah, told through illustrated scenes with Arabic text and word-by-word English captions.", videos:["al-sunabihi"]},
  {id:"trich", name:"Trichotillomania", group:"Motion & Video", type:"Awareness short · 6-second excerpt", copy:"An excerpt from a vertical short about hair-pulling disorder, using cinematic imagery and bold kinetic typography.", videos:["trich"]},
  {id:"talut-final", name:"Talut — Final Animation", group:"Motion & Video", type:"Animated historical short", copy:"A vertical animated storytelling piece about Talut, with illustrated scenes and timed captions.", videos:["talut-final"]},
  {id:"people-sabbath-short", name:"People of the Sabbath — Short", group:"Motion & Video", type:"Animated story short", copy:"A vertical animated story about the People of the Sabbath, presented with illustrated scenes and captions.", videos:["people-sabbath-short"]},
  {id:"v-video", name:"V Video — Storytelling Short", group:"Motion & Video", type:"Short-form animation", copy:"A vertical storytelling edit built from illustrated scenes and timed captions.", videos:["v-video"]},
  {id:"jazari", name:"Al-Jazari", group:"Motion & Video", type:"Documentary excerpt", copy:"An Arabic documentary on the engineer Al-Jazari, with English subtitles, illustrated machinery and motion typography.", videos:["jazari"]},
  {id:"clock", name:"The Elephant Clock", group:"Motion & Video", type:"Historical motion short", copy:"An Arabic visual explanation of Al-Jazari’s elephant clock, using close-ups of the mechanism and short captions.", videos:["clock"]},
  {id:"kaab", name:"The Story of Ka’b", group:"AI Content", type:"AI-assisted historical short", copy:"Two cuts of an Arabic historical story. The second version uses Google Flow footage and kinetic captions.", videos:["kaab","kaab-flow"]},
  {id:"game", name:"The Last Light", group:"Unity Games", type:"Narrative prototype", copy:"A Unity project that moves from 2D dialogue to 3D exploration. Its second chapter includes a third-person controller, light-shard collection and environmental changes as the player restores the world.", images:["game","game-dialogue","game-characters","game-darkness","game-shard","game-finale"]},
  {id:"third-person", name:"Third-Person Unity Prototype", group:"Unity Games", type:"Editor playtest footage", copy:"Two recordings from a Unity playtest, showing third-person movement in an outdoor level.", videos:["third-person","third-person-wide"]},
  {id:"island", name:"Floating Island", group:"Blender 3D", type:"Environment", copy:"A stylized floating landscape combining a miniature city, a mountain and forested terrain. The gallery shows daylight, night lighting, and spring, winter and desert variations.", images:["island","island-night","island-spring","island-winter","island-desert"]},
  {id:"phones", name:"Android vs. iPhone", group:"Motion & Video", type:"Animated short", copy:"A vertical tech comparison that uses animated phone characters, score graphics and short on-screen labels.", videos:["phones"]},
  {id:"nour", name:"Nour Perfume", group:"Blender 3D", type:"Product visualization", copy:"Three settings for a perfume bottle, from polished studio reflections to grass and a rain-soaked scene.", images:["nour","nour-nature","nour-rain"]},
  {id:"tube-spa", name:"Leave-In Repair", group:"Blender 3D", type:"Product visualization", copy:"A tube packaging visualization across a dark spa arrangement, a bright bathroom and a stylized botanical scene. A scene preview shows the tube on a simple pedestal.", images:["tube-spa","tube-bath","tube-nature","tube-model"]},
  {id:"wolf", name:"Wolf Story", group:"AI Content", type:"AI-assisted short", copy:"A short-form storytelling experiment with AI-assisted wolf imagery and timed captions.", videos:["wolf"]},
  {id:"erada-lion", name:"Erada — Willpower", group:"AI Content", type:"Short-form storytelling", copy:"Two visual treatments of a 37-second Arabic short, pairing a stylized lion sequence with a live-action cut.", videos:["erada-lion","erada-real"]},
  {id:"gameplay", name:"Unity Arcade Prototype", group:"Unity Games", type:"Gameplay capture", copy:"A playable arcade prototype with score tracking and a health display, shown in the Unity editor.", videos:["gameplay"]},
  {id:"words", name:"Town of Words", group:"Motion & Video", type:"Character animation excerpt", copy:"An illustrated children’s story with 2D characters, dialogue and English subtitles.", videos:["words"]},
  {id:"nafs", name:"Al-Mutanabbi", group:"Motion & Video", type:"Motion study", copy:"An Arabic vertical motion study that uses illustrated imagery and oversized type to introduce the poet Al-Mutanabbi. The second video is the text-free cut.", videos:["nafs","nafs-clean"]},
  {id:"khalid-short", name:"Khalid ibn al-Walid", group:"Motion & Video", type:"Historical storytelling", copy:"A vertical cut and a documentary excerpt exploring the same historical subject in two formats.", videos:["khalid-short","khalid"]},
  {id:"ocd", name:"OCD Explained", group:"Motion & Video", type:"Full explainer · 4:14", copy:"An Arabic explainer about obsessive-compulsive disorder, presented as an edited visual story.", videos:["ocd"]},
  {id:"jackies", name:"Jackie’s — 10 Years", group:"Motion & Video", type:"Social reel excerpt", copy:"An anniversary reel formatted for vertical playback.", videos:["jackies"]},
  {id:"nour-unlock", name:"Nour Amr — Social Reels", group:"Motion & Video", type:"Short-form campaign samples", copy:"Two vertical pieces, Unlock and Exam Night, that use animated mobile interfaces to tell the story.", videos:["nour-unlock","nour-exams"]},
  {id:"12th", name:"12th", group:"Motion & Video", type:"Food promo sample", copy:"A restaurant promo built around a cinematic dining sequence and English subtitles.", videos:["12th"]},
  {id:"cho", name:"Makers of Happiness", group:"Motion & Video", type:"Commercial sample", copy:"A food-themed promo with product imagery and a typographic end card.", videos:["cho"]},
  {id:"edit3", name:"Kitchen Prep", group:"Motion & Video", type:"Food reel", copy:"A vertical food edit using close-up footage of ingredients and preparation.", videos:["edit3"]},
  {id:"dream", name:"The Dream Shop", group:"Motion & Video", type:"Vertical project excerpt", copy:"A sample from the vertical After Effects project.", videos:["dream"]},
  {id:"musa", name:"Musa and Al-Khidr", group:"Motion & Video", type:"Storytelling excerpt", copy:"An Arabic narrative video retelling the story of Musa and Al-Khidr.", videos:["musa"]},
  {id:"hudhafah", name:"Abdullah ibn Hudhafah", group:"Motion & Video", type:"Historical video excerpt", copy:"An excerpt from a historical storytelling video.", videos:["hudhafah"]},
  {id:"stadium", name:"To the Stadium", group:"Motion & Video", type:"Live-action edit", copy:"A location-based video with exterior footage.", videos:["stadium"]},
  {id:"edit2", name:"City from Above", group:"Motion & Video", type:"Aerial editing studies", copy:"Two edits built from aerial footage, with a monochrome rooftop sequence and a color cut over a coastal city.", videos:["edit2","edit4"]},
  {id:"edit5", name:"Playing Card Motion Studies", group:"Motion & Video", type:"Motion graphics shorts", copy:"Two vertical studies using playing-card imagery, bold suit symbols and contrasting compositions.", videos:["edit5","edit6"]},
  {id:"unity-short", name:"Games Made with Unity & Unreal", group:"Motion & Video", type:"Gaming shorts", copy:"Two vertical gaming edits using release-year titles and game footage.", videos:["unity-short","unreal-short"]},
  {id:"gta-edit", name:"GTA VI — Fan Edit", group:"Motion & Video", type:"Gaming edit excerpt", copy:"A vertical fan edit combining game imagery, neon graphics and on-screen captions.", videos:["gta-edit"]},
  {id:"perfume", name:"Aura Perfume", group:"Blender 3D", type:"Product lighting study", copy:"A perfume bottle render built around amber glass, highlights and a reflective surface.", images:["perfume"]},
  {id:"luffy", name:"Luffy", group:"Blender 3D", type:"Fan character study", copy:"A Blender character study based on Luffy from One Piece.", videos:["luffy-turn"], images:["luffy"]},
  {id:"manory", name:"Manory", group:"Blender 3D", type:"Character model preview", copy:"A full-body Blender viewport preview of a stylized character with a black-and-white costume.", images:["manory"]},
  {id:"black-bird", name:"Black Bird", group:"Visual Design", type:"Poster concept", copy:"A key-art study with layered silhouettes, forest imagery and a reflected title.", images:["black-bird"]},
];

document.documentElement.classList.add("js");
const filters = document.querySelector("#filters");
const grid = document.querySelector("#projects");
const viewer = document.querySelector("#viewer");
const media = document.querySelector("#project-media");
let current = projects; // the list prev/next walks through
let index = 0;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function openProject(project, list = current) {
  current = list;
  index = Math.max(0, list.indexOf(project));
  document.querySelector("#project-type").textContent = `${project.group} · ${project.type}`;
  document.querySelector("#project-title").textContent = project.name;
  document.querySelector("#project-description").textContent = project.copy;
  document.querySelector("#counter").textContent = `${index + 1} / ${list.length}`;
  media.replaceChildren();
  for (const id of project.videos ?? []) {
    const video = element("video");
    video.controls = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.poster = `media/${id}.jpg`;
    video.src = `media/${id}.mp4`;
    video.setAttribute("aria-label", project.name);
    video.addEventListener("play", () => {
      for (const other of media.querySelectorAll("video")) {
        if (other !== video) other.pause();
      }
    });
    media.append(video);
  }
  for (const [i, id] of (project.images ?? []).entries()) {
    const image = element("img");
    image.src = `media/${id}.jpg`;
    image.alt = `${project.name} — image ${i + 1}`;
    image.loading = "lazy";
    media.append(image);
  }
  viewer.scrollTop = 0;
  if (!viewer.open) viewer.showModal();
  document.dispatchEvent(new CustomEvent("project:open", {detail: project}));
}

function step(delta) {
  openProject(current[(index + delta + current.length) % current.length]);
}

function badge(project) {
  const v = project.videos?.length ?? 0, i = project.images?.length ?? 0;
  const parts = [];
  if (v) parts.push(v > 1 ? `▶ ${v} videos` : "▶ Video");
  if (i) parts.push(i > 1 ? `${i} images` : "Image");
  return parts.join(" · ");
}

const wide = new Set(["jazari", "game", "island", "words"]); // landscape hero pieces shown double width

function card(project, selection) {
  const node = element("button", "", wide.has(project.id) ? "card wide" : "card");
  node.type = "button";
  node.dataset.id = project.id;
  const thumb = element("span", "", "thumb");
  const image = element("img");
  image.src = `media/${project.id}.jpg`;
  image.alt = "";
  image.loading = "lazy";
  thumb.append(image, element("span", badge(project), "badge"));
  const preview = project.videos?.[0];
  if (preview && matchMedia("(hover: hover)").matches) {
    let video;
    node.addEventListener("mouseenter", () => {
      // created on first hover so the grid doesn't load 30 videos up front
      video ??= Object.assign(element("video"), {src: `media/${preview}.mp4`, muted: true, loop: true, playsInline: true});
      if (!video.isConnected) thumb.append(video);
      video.play().then(() => node.classList.add("playing")).catch(() => {});
    });
    node.addEventListener("mouseleave", () => { node.classList.remove("playing"); video?.pause(); });
  }
  const copy = element("span", "", "card-copy");
  const text = element("span");
  text.append(element("span", project.type, "tag"), element("strong", project.name));
  copy.append(text, element("span", "↗", "arrow"));
  node.append(thumb, copy);
  node.addEventListener("click", () => openProject(project, selection));
  return node;
}

function showProjects(group) {
  const selection = group === "All" ? projects : projects.filter(project => project.group === group);
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.group === group));
  }
  grid.replaceChildren(...selection.map((project, i) => {
    const node = card(project, selection);
    node.style.animationDelay = `${Math.min(i, 9) * 40}ms`;
    return node;
  }));
  document.querySelector("#results").textContent = `${selection.length} projects shown`;
  document.dispatchEvent(new CustomEvent("projects:render", {detail: group}));
}

const groups = new Map([
  ["all", "All"], ["motion", "Motion & Video"], ["ai", "AI Content"],
  ["3d", "Blender 3D"], ["games", "Unity Games"], ["design", "Visual Design"],
]);
const track = new URLSearchParams(location.search).get("track");

for (const [key, group] of groups) {
  const button = element("button", group);
  button.type = "button";
  button.dataset.group = group;
  const count = group === "All" ? projects.length : projects.filter(p => p.group === group).length;
  button.append(element("sup", String(count)));
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    if (key === "all") url.searchParams.delete("track");
    else url.searchParams.set("track", key);
    try { if (location.protocol !== "file:") history.replaceState(null, "", url); } catch {}
    showProjects(group);
  });
  filters.append(button);
}

document.querySelector("#stat-projects").textContent = projects.length;
// hero showreel: cycles landscape clips, clicking opens whichever is playing
const reel = [["jazari","jazari"],["words","words"],["khalid","khalid-short"],["edit2","edit2"]];
const feature = document.querySelector("#feature");
const reelVideo = feature.querySelector("video");
const bars = feature.querySelector(".reel-bars");
const REEL_SECONDS = 7;
let reelIndex = 0;
bars.append(...reel.map(() => element("i")));
function reelProject() { return projects.find(p => p.id === reel[reelIndex][1]); }
function showReel(i) {
  reelIndex = i % reel.length;
  const [clip] = reel[reelIndex], project = reelProject();
  feature.classList.add("swap");
  setTimeout(() => {
    reelVideo.src = `media/${clip}.mp4`;
    reelVideo.poster = `media/${clip}.jpg`;
    reelVideo.play().catch(() => {});
    document.querySelector("#reel-name").textContent = project.name;
    document.querySelector("#reel-type").textContent = `${project.type} ↗`;
    feature.classList.remove("swap");
  }, i ? 400 : 0);
}
reelVideo.loop = false;
reelVideo.addEventListener("timeupdate", () => {
  const t = Math.min(reelVideo.currentTime / REEL_SECONDS, 1);
  [...bars.children].forEach((bar, i) => bar.style.setProperty("--t", i < reelIndex ? 1 : i === reelIndex ? t : 0));
  if (t >= 1 && !feature.classList.contains("swap")) showReel(reelIndex + 1);
});
reelVideo.addEventListener("ended", () => showReel(reelIndex + 1));
feature.addEventListener("click", () => openProject(reelProject(), projects));
showReel(0);

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.documentElement.style.setProperty("--p", max > 0 ? scrollY / max : 0);
}, {passive: true});
document.querySelector("#prev").addEventListener("click", () => step(-1));
document.querySelector("#next").addEventListener("click", () => step(1));
viewer.addEventListener("keydown", event => {
  if (event.target.closest("video")) return;
  if (event.key === "ArrowLeft") step(-1);
  if (event.key === "ArrowRight") step(1);
});
viewer.addEventListener("close", () => media.replaceChildren());

const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add("in"); observer.unobserve(entry.target); }
}, {threshold: .12});
document.querySelectorAll(".reveal").forEach(node => observer.observe(node));

showProjects(groups.get(track) ?? "All");
