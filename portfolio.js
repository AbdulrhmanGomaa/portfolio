const projects = [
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
  {id:"nafs", name:"Al-Mutanabbi", group:"Motion & Video", type:"Motion study", copy:"An Arabic vertical motion study that uses illustrated imagery and oversized type to introduce the poet Al-Mutanabbi.", videos:["nafs"]},
  {id:"khalid-short", name:"Khalid ibn al-Walid", group:"Motion & Video", type:"Historical storytelling", copy:"A vertical cut and a documentary excerpt exploring the same historical subject in two formats.", videos:["khalid-short","khalid"]},
  {id:"ocd", name:"OCD Explained", group:"Motion & Video", type:"Explainer excerpt", copy:"An Arabic explainer about obsessive-compulsive disorder, presented as an edited visual story.", videos:["ocd"]},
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

const filters = document.querySelector("#filters");
const grid = document.querySelector("#projects");
const viewer = document.querySelector("#viewer");
const media = document.querySelector("#project-media");

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function openProject(project) {
  document.querySelector("#project-title").textContent = project.name;
  document.querySelector("#project-description").textContent = project.copy;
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
  for (const [index, id] of (project.images ?? []).entries()) {
    const image = element("img");
    image.src = `media/${id}.jpg`;
    image.alt = `${project.name} — image ${index + 1}`;
    media.append(image);
  }
  viewer.showModal();
}

function showProjects(group) {
  const selection = group === "All" ? projects : projects.filter(project => project.group === group);
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.textContent === group));
  }
  grid.replaceChildren(...selection.map(project => {
    const card = element("button", "", "card");
    card.type = "button";
    const image = element("img");
    image.src = `media/${project.id}.jpg`;
    image.alt = "";
    image.loading = "lazy";
    const copy = element("span", "", "card-copy");
    copy.append(element("span", project.type, "tag"), element("strong", project.name));
    card.append(image, copy);
    card.addEventListener("click", () => openProject(project));
    return card;
  }));
  document.querySelector("#results").textContent = `${selection.length} projects shown`;
}

const groups = new Map([
  ["all", "All"], ["motion", "Motion & Video"], ["ai", "AI Content"],
  ["3d", "Blender 3D"], ["games", "Unity Games"], ["design", "Visual Design"],
]);
const track = new URLSearchParams(location.search).get("track");

for (const [key, group] of groups) {
  const button = element("button", group);
  button.type = "button";
  button.addEventListener("click", () => {
    const url = new URL(location.href);
    if (key === "all") url.searchParams.delete("track");
    else url.searchParams.set("track", key);
    if (location.protocol !== "file:") history.replaceState(null, "", url);
    showProjects(group);
  });
  filters.append(button);
}
document.querySelector("#feature").addEventListener("click", () => openProject(projects.find(project => project.id === "island")));
viewer.addEventListener("close", () => media.replaceChildren());
showProjects(groups.get(track) ?? "All");
