// LANTERN — turning game state into something a keeper can see and click.
import { SCENES } from "./scenes.js";
import { CONTROLS_LINE, EPILOGUE, ITEMS, PREMISE } from "./story.js";
import { objectiveText } from "./engine.js";

export function render(els, s, onHotspot) {
  els.objective.innerHTML = `<b>Objective:</b> ${objectiveText(s)}`;
  els.feedback.textContent = s.feedback;

  const scene = SCENES[s.scene];
  els.scene.innerHTML = scene.svg(s);
  for (const spot of scene.hotspots) {
    if (!spot.when(s)) continue;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hotspot" + (spot.nav ? " nav" : "");
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.style.width = `${spot.w}%`;
    btn.style.height = `${spot.h}%`;
    btn.setAttribute("aria-label", spot.label);
    btn.innerHTML = `<span class="dot"></span><span class="tag">${spot.label}</span>`;
    btn.addEventListener("click", () => onHotspot(spot));
    els.scene.appendChild(btn);
  }

  els.inventory.innerHTML = "";
  if (s.inv.length === 0) {
    const span = document.createElement("span");
    span.className = "empty";
    span.textContent = "Your pockets are empty.";
    els.inventory.appendChild(span);
  }
  for (const item of s.inv) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "inv-item" + (s.selected === item ? " selected" : "");
    btn.textContent = ITEMS[item].name;
    btn.addEventListener("click", () => onHotspot({ id: "__inv__", item }));
    els.inventory.appendChild(btn);
  }

  if (!s.started) {
    els.overlay.hidden = false;
    els.overlay.innerHTML =
      `<h1>LANTERN</h1>` +
      `<p>${PREMISE}</p>` +
      `<p class="controls">${CONTROLS_LINE}</p>` +
      `<button type="button" class="big-btn" id="startBtn">Begin the watch</button>`;
  } else if (s.over) {
    els.overlay.hidden = false;
    els.overlay.innerHTML =
      `<h2>The light holds.</h2>` +
      `<p>${EPILOGUE}</p>` +
      `<p><b>Moves taken:</b> ${s.moves}</p>` +
      `<button type="button" class="big-btn" id="againBtn">Play again</button>`;
  } else {
    els.overlay.hidden = true;
    els.overlay.innerHTML = "";
  }
}
