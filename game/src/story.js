// LANTERN — every word the game speaks lives here, so the engine stays clean.

export const ITEMS = {
  matches: { name: "MATCHES", blurb: "A waxed box of matches, dry as tinder. Good." },
  tin: { name: "SARDINE TIN", blurb: "One tin of sardines in oil. Someone's breakfast." },
  stool: { name: "STOOL", blurb: "A sturdy three-legged stool. Mind the wobble." },
  oilcan: { name: "OIL CAN", blurb: "Lamp oil, full to the brim. Careful with it." },
};

// The objective line at the top, one per chapter of the puzzle chain.
export const OBJECTIVES = [
  "Relight the lamp and warn the ship. First — the note on your desk.",
  "Find matches, lamp oil, and a way to reach both. Start with the desk drawer.",
  "Matches found. Now for lamp oil — and something to stand on. Try the kitchen.",
  "The cat is sitting on exactly what you need. Cats take bribes.",
  "You have a stool. The oil can is on the store-room's high shelf.",
  "Oil in hand. Fill the great lamp in the Lamp Room.",
  "The lamp is full. Now give it a flame.",
  "The lamp is lit! Ring the gallery bell — warn the ship!",
  "Done. The light is burning and the ship is safe.",
];

export const HINTS = [
  "Read the note on the desk in your bedroom. Keepers before you left wisdom there.",
  "Open the desk drawer. Something small and strikeable lives in it.",
  "The kitchen cupboard holds breakfast. The kitchen stool holds a cat. Connect the dots.",
  "Open the sardine tin's future: give it to the cat, and the stool is yours.",
  "Head to the Store Room and use the stool on the high shelf.",
  "Take the oil can up to the Lamp Room and use it on the lamp.",
  "Use the matches on the filled lamp. Strike, and stand back.",
  "Out to the gallery with you — ring the bell, loud and long.",
  "Nothing left to do but watch the dawn. You did well, keeper.",
];

export const NOTE_TEXT =
  "The note, in your own hand: “Lamp first, always. Matches in the desk drawer. " +
  "Oil in the store room, top shelf — mind you take the stool. Feed that cat before " +
  "she trips you. And ring the bell once she's lit, so they know we see them.”";

export const ARRIVE = {
  bedroom: "Your bedroom. Damp boots, cold stove, and a bed you'll see again at noon.",
  kitchen: "The kitchen. Something smells faintly of fish and yesterday.",
  store: "The store room. Rope, cork, canvas — and oil, somewhere up high.",
  lamp: "The Lamp Room. The great lens stands dark and patient above the sea.",
};

export const LINES = {
  bed: "You made that bed at dusk. Unmaking it now would be a crime against keepers.",
  bedAgain: "Still made. Still not the time.",
  drawerOpen: "The drawer sticks, then gives. Inside: a box of MATCHES, dry and waiting.",
  drawerEmpty: "The drawer holds only dust and an old tide table now.",
  drawerAgain: "The drawer is open. The matches are right there, keeper.",
  takeMatches: "You pocket the MATCHES. One less thing between the ship and the rocks.",
  cupboardOpen: "The cupboard creaks open. One SARDINE TIN, solemn as a church mouse.",
  cupboardAgain: "The cupboard gapes, empty of everything but a ring where the tin sat.",
  cupboardEmpty: "Nothing left in the cupboard but crumbs and optimism.",
  takeTin: "You take the SARDINE TIN. Somewhere nearby, a nose twitches.",
  catLook: "Marmalade the cat is asleep on the stool, dreaming of fish. Her timing is impeccable.",
  catFed:
    "You crack the tin. Marmalade descends like royalty to a banquet, and the STOOL is yours.",
  stoolGuarded: "You reach for the stool. A paw, heavy as a harbourmaster's stamp, says no.",
  takeStool: "You take the STOOL. Marmalade does not look up. The tin has her whole heart.",
  shelfLook: "The high shelf: spare wicks, a jar of screws, and the OIL CAN, gleaming out of reach.",
  oilTooHigh: "The oil can is a full arm's length too high. Keepers have pride, but also stools.",
  stoolPlaced: "You set the STOOL beneath the shelf and climb up, knees complaining in harmony.",
  takeOil: "Got it — the OIL CAN, heavy and sloshing. Down you come, carefully.",
  crates: "Crates of spare glass and lamp chimneys. Nothing you need — tonight, at least.",
  lampDry: "The lamp is dry as bone. It needs oil.",
  lampFull: "The lamp drinks the last of the oil and gleams, ready. It needs a flame now.",
  lampFilledLook: "The lamp is full of oil and holding its breath. It needs a flame.",
  lampLitLook: "The lamp blazes, and the great lens throws its beam across the water.",
  fillFirst: "You strike a match against a dry lamp. It hisses at you, quite fairly. Oil first.",
  lightLamp:
    "The match catches, the wick takes, and the lamp BLOOMS into light. The whole room breathes again.",
  bellEarly: "Ring now and you'll only wake the gulls. Light the lamp first — then make noise.",
  ringBell:
    "You haul the bell rope and the bell peals out over the water — we see you, we see you —",
};

export const WRONG = {
  "matches|cat": "You show the matches to Marmalade. She opens one eye. “Don't even think about it.”",
  "matches|lamp": null, // the real path, handled by the engine
  "tin|stool": "You offer the tin to the stool. The stool, being wood, cannot appreciate it. The cat can.",
  "tin|lamp": "Sardines are not lamp oil, whatever the cat believes.",
  "stool|lamp": "You hold the stool up to the lamp. The lamp is not tired. It is thirsty.",
  "oilcan|cat": "Marmalade sniffs the oil can and sneezes. Lamp oil is not on her menu.",
  "oilcan|stool": "Oiling a stool is how keepers invent new ways to fall down. No.",
  "matches|shelf": "You are not setting the store room on fire. Not tonight, not ever.",
  "stool|cat": "The cat is already ON the stool. This is precisely the problem.",
  default: "The {item} has no business with the {target}. Even the sea seems to sigh.",
};

export const EPILOGUE =
  "Out on the water, the ship's lantern swings wide — she has seen your light and " +
  "your bell, and she turns, slow and grateful, away from the rocks. Behind you the " +
  "lamp settles into its steady burn. Dawn comes up grey and gold. Somewhere below, " +
  "a cat is finishing the sardines. The watch is kept. Well done, keeper.";

export const PREMISE =
  "You are the lighthouse keeper, and you have woken before dawn to the worst " +
  "silence in the world: the great lamp has gone out in the night, and a ship is " +
  "steering straight for the rocks. Relight the lamp. Warn the ship. Hurry.";

export const CONTROLS_LINE =
  "Click to look, take and use. Select an item, then click where to use it.";
