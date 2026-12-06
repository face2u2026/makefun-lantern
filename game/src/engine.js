// LANTERN — the rules of the night: state, the puzzle chain, and what
// happens when a keeper clicks on things (wisely or otherwise).
import { ARRIVE, HINTS, ITEMS, LINES, NOTE_TEXT, OBJECTIVES, WRONG } from "./story.js";

export function newGame() {
  return {
    scene: "bedroom",
    started: false,
    over: false,
    moves: 0,
    selected: null,
    inv: [],
    took: { matches: false, tin: false, stool: false, oilcan: false },
    flags: {
      noteRead: false,
      drawerOpen: false,
      cupboardOpen: false,
      catFed: false,
      stoolPlaced: false,
      lampFilled: false,
      lampLit: false,
      bedSeen: false,
    },
    feedback: "The lamp is out. The dark feels heavier than it should.",
  };
}

export function stageOf(s) {
  if (s.over) return 8;
  if (s.flags.lampLit) return 7;
  if (s.flags.lampFilled) return 6;
  if (s.took.oilcan) return 5;
  if (s.took.stool) return 4;
  if (s.took.tin) return 3;
  if (s.took.matches) return 2;
  if (s.flags.noteRead) return 1;
  return 0;
}

export function objectiveText(s) {
  if (s.flags.catFed && !s.took.stool && !s.over) {
    return "Marmalade is fed and dreaming. Take the STOOL before she changes her mind.";
  }
  return OBJECTIVES[stageOf(s)];
}

export function hintText(s) {
  const f = s.flags;
  if (!f.noteRead) return HINTS[0];
  if (!f.drawerOpen) return "Open the desk drawer in your bedroom — something small and strikeable lives in it.";
  if (!s.took.matches) return HINTS[1];
  if (!f.cupboardOpen) return "Open the kitchen cupboard. Breakfast is in there, of a sort.";
  if (!s.took.tin) return "Take the sardine tin from the cupboard.";
  if (!f.catFed) return "Select the SARDINE TIN in your pack, then click Marmalade the cat.";
  if (!s.took.stool) return "The stool is unguarded at last. Take it.";
  if (!f.stoolPlaced) return "In the Store Room, select the STOOL and click the high shelf (or the oil can).";
  if (!s.took.oilcan) return "Climb up and take the OIL CAN from the shelf.";
  if (!f.lampFilled) return "In the Lamp Room, select the OIL CAN and click the great lamp.";
  if (!f.lampLit) return HINTS[6];
  if (!s.over) return HINTS[7];
  return HINTS[8];
}

function give(s, item) {
  s.took[item] = true;
  if (!s.inv.includes(item)) s.inv.push(item);
}

function consume(s, item) {
  s.inv = s.inv.filter((i) => i !== item);
  if (s.selected === item) s.selected = null;
}

export function clickInventory(s, item) {
  if (!s.started || s.over) return;
  if (s.selected === item) {
    s.selected = null;
    s.feedback = `You put the ${ITEMS[item].name} away.`;
  } else {
    s.selected = item;
    s.feedback = `${ITEMS[item].blurb} (Selected — now click where to use it.)`;
  }
}

function useItemOn(s, item, spot) {
  const target = spot.id;
  // The true path, link by link.
  if (item === "tin" && target === "cat" && !s.flags.catFed) {
    s.flags.catFed = true;
    consume(s, "tin");
    s.feedback = LINES.catFed;
    return;
  }
  if (item === "stool" && (target === "shelf" || target === "oilcan")) {
    s.flags.stoolPlaced = true;
    consume(s, "stool");
    s.feedback = LINES.stoolPlaced;
    return;
  }
  if (item === "oilcan" && target === "lamp") {
    s.flags.lampFilled = true;
    consume(s, "oilcan");
    s.feedback = LINES.lampFull;
    return;
  }
  if (item === "matches" && target === "lamp") {
    if (!s.flags.lampFilled) {
      s.feedback = LINES.fillFirst;
    } else {
      s.flags.lampLit = true;
      s.feedback = LINES.lightLamp;
    }
    return;
  }
  // Everything else earns a specific, slightly wounded reply.
  const key = `${item}|${target}`;
  if (WRONG[key]) {
    s.feedback = WRONG[key];
  } else {
    s.feedback = WRONG.default
      .replace("{item}", ITEMS[item].name)
      .replace("{target}", spot.label.toLowerCase());
  }
}

export function clickHotspot(s, spot) {
  if (!s.started || s.over) return;
  s.moves += 1;

  if (spot.nav) {
    s.selected = null;
    s.scene = spot.nav;
    s.feedback = ARRIVE[spot.nav];
    return;
  }
  if (s.selected) {
    const item = s.selected;
    s.selected = null;
    useItemOn(s, item, spot);
    return;
  }

  switch (spot.id) {
    case "note":
      s.flags.noteRead = true;
      s.feedback = NOTE_TEXT;
      break;
    case "drawer":
      if (!s.flags.drawerOpen) {
        s.flags.drawerOpen = true;
        s.feedback = LINES.drawerOpen;
      } else {
        s.feedback = s.took.matches ? LINES.drawerEmpty : LINES.drawerAgain;
      }
      break;
    case "matches":
      give(s, "matches");
      s.feedback = LINES.takeMatches;
      break;
    case "bed":
      s.feedback = s.flags.bedSeen ? LINES.bedAgain : LINES.bed;
      s.flags.bedSeen = true;
      break;
    case "cupboard":
      if (!s.flags.cupboardOpen) {
        s.flags.cupboardOpen = true;
        s.feedback = LINES.cupboardOpen;
      } else {
        s.feedback = s.took.tin ? LINES.cupboardEmpty : LINES.cupboardAgain;
      }
      break;
    case "tin":
      give(s, "tin");
      s.feedback = LINES.takeTin;
      break;
    case "cat":
      s.feedback = s.flags.catFed
        ? "Marmalade is deep in sardines and beyond all earthly concerns."
        : LINES.catLook;
      break;
    case "stool":
      if (!s.flags.catFed) {
        s.feedback = LINES.stoolGuarded;
      } else {
        give(s, "stool");
        s.feedback = LINES.takeStool;
      }
      break;
    case "shelf":
      s.feedback = LINES.shelfLook;
      break;
    case "oilcan":
      if (s.flags.stoolPlaced) {
        give(s, "oilcan");
        s.feedback = LINES.takeOil;
      } else {
        s.feedback = LINES.oilTooHigh;
      }
      break;
    case "crates":
      s.feedback = LINES.crates;
      break;
    case "lamp":
      if (s.flags.lampLit) s.feedback = LINES.lampLitLook;
      else if (s.flags.lampFilled) s.feedback = LINES.lampFilledLook;
      else s.feedback = LINES.lampDry;
      break;
    case "bell":
      if (!s.flags.lampLit) {
        s.feedback = LINES.bellEarly;
      } else {
        s.over = true;
        s.feedback = LINES.ringBell;
      }
      break;
    default:
      s.feedback = "Nothing happens. The night keeps its secrets.";
  }
}
