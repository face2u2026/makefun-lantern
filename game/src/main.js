// LANTERN — boot: wire the engine to the page, and honour the
// deterministic ?shot= states the screenshots are taken from.
import { clickHotspot, clickInventory, hintText, newGame } from "./engine.js";
import { render } from "./render.js";
import { ARRIVE, LINES } from "./story.js";

const els = {
  objective: document.getElementById("objective"),
  scene: document.getElementById("scene"),
  overlay: document.getElementById("overlay"),
  feedback: document.getElementById("feedback"),
  inventory: document.getElementById("inventory"),
  hintBtn: document.getElementById("hintBtn"),
};

let state = newGame();

function draw() {
  render(els, state, handleTap);
}

function handleTap(spot) {
  if (spot.id === "__inv__") {
    clickInventory(state, spot.item);
  } else {
    clickHotspot(state, spot);
  }
  draw();
}

els.hintBtn.addEventListener("click", () => {
  if (state.started && !state.over) {
    state.feedback = `Hint: ${hintText(state)}`;
    draw();
  }
});

els.overlay.addEventListener("click", (ev) => {
  const id = ev.target && ev.target.id;
  if (id === "startBtn") {
    state.started = true;
    state.feedback = ARRIVE.bedroom;
    draw();
  } else if (id === "againBtn") {
    state = newGame();
    state.started = true;
    state.feedback = ARRIVE.bedroom;
    draw();
  }
});

// --- Deterministic states for screenshots: rendered at once, no input. ---
const params = new URLSearchParams(location.search);
const shot = params.get("shot");
if (shot === "play") {
  state.started = true;
  state.scene = "lamp";
  state.moves = 17;
  state.flags.noteRead = true;
  state.flags.drawerOpen = true;
  state.flags.cupboardOpen = true;
  state.flags.catFed = true;
  state.flags.stoolPlaced = true;
  state.took.matches = true;
  state.took.tin = true;
  state.took.stool = true;
  state.took.oilcan = true;
  state.inv = ["oilcan", "matches"];
  state.feedback = LINES.lampDry;
} else if (shot === "end") {
  state.started = true;
  state.over = true;
  state.scene = "lamp";
  state.moves = 23;
  state.flags.noteRead = true;
  state.flags.catFed = true;
  state.flags.lampFilled = true;
  state.flags.lampLit = true;
  state.took.matches = true;
  state.took.oilcan = true;
  state.inv = ["matches"];
  state.feedback = LINES.ringBell;
}
// ?shot=start (and plain visits) simply show the start screen.

draw();
