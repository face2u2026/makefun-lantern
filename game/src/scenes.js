// LANTERN — the four rooms: flat inline SVG pictures plus hotspot maps.
// Hotspot x/y/w/h are percentages of the scene, so they track the picture
// at any size. `when` hides a hotspot once the world has moved on.

const WALL = "#0e3a44";
const WALL_DARK = "#092a33";
const FLOOR = "#061e25";
const WOOD = "#5a4030";
const WOOD_DARK = "#3e2c20";
const AMBER = "#ffb545";
const CREAM = "#f7ead2";

function base() {
  return (
    `<rect width="800" height="500" fill="${WALL}"/>` +
    `<rect y="380" width="800" height="120" fill="${FLOOR}"/>` +
    `<rect y="374" width="800" height="6" fill="${WALL_DARK}"/>`
  );
}

function stars(points) {
  return points
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="${CREAM}" opacity="0.8"/>`)
    .join("");
}

export function bedroomSvg(s) {
  const drawer = s.flags.drawerOpen
    ? `<rect x="470" y="330" width="120" height="34" fill="${WOOD_DARK}" stroke="#241811"/>` +
      (s.took.matches
        ? ""
        : `<rect x="505" y="318" width="46" height="16" rx="3" fill="#b3402e"/>` +
          `<rect x="505" y="324" width="46" height="4" fill="${CREAM}"/>`)
    : `<rect x="462" y="322" width="120" height="42" fill="${WOOD}" stroke="#241811"/>` +
      `<circle cx="522" cy="343" r="5" fill="${AMBER}"/>`;
  return (
    `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-label="Bedroom">` +
    base() +
    // window with moon
    `<rect x="60" y="60" width="150" height="190" fill="#071e2c" stroke="${WOOD_DARK}" stroke-width="8"/>` +
    `<circle cx="160" cy="110" r="26" fill="#f2e3bb"/>` +
    stars([[90, 90], [110, 160], [185, 190], [80, 210], [195, 80]]) +
    // bed
    `<rect x="40" y="330" width="260" height="46" rx="8" fill="${WOOD_DARK}"/>` +
    `<rect x="40" y="300" width="260" height="40" rx="10" fill="#274b63"/>` +
    `<rect x="52" y="288" width="70" height="34" rx="9" fill="${CREAM}"/>` +
    `<rect x="120" y="306" width="180" height="30" rx="10" fill="#7a3038"/>` +
    // desk + note + drawer unit
    `<rect x="440" y="300" width="190" height="14" fill="${WOOD}"/>` +
    `<rect x="452" y="314" width="16" height="80" fill="${WOOD_DARK}"/>` +
    `<rect x="600" y="314" width="16" height="80" fill="${WOOD_DARK}"/>` +
    `<rect x="486" y="282" width="58" height="20" rx="2" fill="${CREAM}" transform="rotate(-4 515 292)"/>` +
    `<line x1="494" y1="290" x2="536" y2="288" stroke="#7a6a4f" stroke-width="2"/>` +
    `<line x1="494" y1="296" x2="530" y2="294" stroke="#7a6a4f" stroke-width="2"/>` +
    drawer +
    // door to the kitchen
    `<rect x="688" y="140" width="92" height="240" fill="${WOOD_DARK}"/>` +
    `<rect x="700" y="156" width="68" height="100" fill="#122f38"/>` +
    `<circle cx="700" cy="272" r="6" fill="${AMBER}"/>` +
    // rug
    `<ellipse cx="400" cy="440" rx="180" ry="26" fill="#173f49"/>` +
    `</svg>`
  );
}

export function kitchenSvg(s) {
  const cupboard = s.flags.cupboardOpen
    ? `<rect x="56" y="86" width="160" height="140" fill="#0a2b33"/>` +
      `<rect x="40" y="80" width="18" height="150" fill="${WOOD}" transform="rotate(-14 49 230)"/>` +
      `<rect x="216" y="80" width="18" height="150" fill="${WOOD}" transform="rotate(14 225 230)"/>` +
      (s.took.tin
        ? ""
        : `<rect x="112" y="150" width="42" height="56" rx="6" fill="#c8cdd2"/>` +
          `<rect x="112" y="168" width="42" height="12" fill="#3f6d8e"/>` +
          `<ellipse cx="133" cy="190" rx="12" ry="7" fill="#8fa5b5"/>`)
    : `<rect x="56" y="86" width="160" height="140" fill="${WOOD}"/>` +
      `<line x1="136" y1="86" x2="136" y2="226" stroke="${WOOD_DARK}" stroke-width="4"/>` +
      `<circle cx="124" cy="158" r="5" fill="${AMBER}"/><circle cx="148" cy="158" r="5" fill="${AMBER}"/>`;
  const catBody = (cx, cy) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="42" ry="24" fill="#d97b2f"/>` +
    `<circle cx="${cx + 34}" cy="${cy - 16}" r="19" fill="#e8893a"/>` +
    `<polygon points="${cx + 22},${cy - 30} ${cx + 30},${cy - 46} ${cx + 40},${cy - 31}" fill="#d97b2f"/>` +
    `<polygon points="${cx + 40},${cy - 32} ${cx + 52},${cy - 44} ${cx + 54},${cy - 27}" fill="#d97b2f"/>` +
    `<path d="M ${cx - 40} ${cy + 6} q -34 4 -40 -18" stroke="#d97b2f" stroke-width="9" fill="none" stroke-linecap="round"/>` +
    `<circle cx="${cx + 40}" cy="${cy - 18}" r="3" fill="#241811"/>`;
  const cat = s.flags.catFed
    ? catBody(285, 408) +
      `<rect x="330" y="416" width="42" height="18" rx="5" fill="#c8cdd2"/>` +
      `<rect x="330" y="424" width="42" height="5" fill="#3f6d8e"/>`
    : catBody(520, 306);
  const stool = s.took.stool
    ? ""
    : `<rect x="468" y="330" width="104" height="14" rx="5" fill="${WOOD}"/>` +
      `<line x1="480" y1="344" x2="468" y2="392" stroke="${WOOD_DARK}" stroke-width="9"/>` +
      `<line x1="520" y1="344" x2="520" y2="394" stroke="${WOOD_DARK}" stroke-width="9"/>` +
      `<line x1="560" y1="344" x2="574" y2="392" stroke="${WOOD_DARK}" stroke-width="9"/>`;
  return (
    `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-label="Kitchen">` +
    base() +
    cupboard +
    // window, still night
    `<rect x="330" y="60" width="130" height="150" fill="#071e2c" stroke="${WOOD_DARK}" stroke-width="8"/>` +
    `<circle cx="420" cy="98" r="18" fill="#f2e3bb"/>` +
    stars([[352, 90], [368, 150], [440, 170]]) +
    // table with a cold teapot
    `<rect x="300" y="300" width="170" height="12" fill="${WOOD}"/>` +
    `<rect x="316" y="312" width="12" height="70" fill="${WOOD_DARK}"/>` +
    `<rect x="442" y="312" width="12" height="70" fill="${WOOD_DARK}"/>` +
    `<ellipse cx="385" cy="292" rx="30" ry="16" fill="#31556b"/>` +
    `<rect x="378" y="272" width="14" height="10" fill="#31556b"/>` +
    stool +
    cat +
    `</svg>`
  );
}

export function storeSvg(s) {
  const oilCan = s.took.oilcan
    ? ""
    : `<g><rect x="508" y="66" width="34" height="38" rx="6" fill="#b8862e"/>` +
      `<rect x="518" y="56" width="14" height="12" fill="#8a641f"/>` +
      `<path d="M 542 74 q 20 6 12 22" stroke="#8a641f" stroke-width="6" fill="none"/>` +
      `<rect x="514" y="80" width="22" height="12" fill="${AMBER}" opacity="0.85"/></g>`;
  const stoolUnder = s.flags.stoolPlaced && !s.took.oilcan
    ? `<rect x="486" y="330" width="104" height="14" rx="5" fill="${WOOD}"/>` +
      `<line x1="498" y1="344" x2="488" y2="392" stroke="${WOOD_DARK}" stroke-width="9"/>` +
      `<line x1="538" y1="344" x2="538" y2="394" stroke="${WOOD_DARK}" stroke-width="9"/>` +
      `<line x1="578" y1="344" x2="590" y2="392" stroke="${WOOD_DARK}" stroke-width="9"/>`
    : "";
  return (
    `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-label="Store Room">` +
    base() +
    // long shelves
    `<rect x="150" y="104" width="520" height="12" fill="${WOOD}"/>` +
    `<rect x="150" y="204" width="520" height="12" fill="${WOOD}"/>` +
    // jars and wicks on the shelves
    `<rect x="180" y="66" width="30" height="38" rx="5" fill="#31556b"/>` +
    `<rect x="226" y="74" width="24" height="30" rx="5" fill="#7a3038"/>` +
    `<rect x="600" y="70" width="34" height="34" rx="5" fill="#31556b"/>` +
    `<rect x="300" y="168" width="40" height="36" rx="5" fill="#4a6741"/>` +
    `<rect x="360" y="176" width="28" height="28" rx="5" fill="#7a3038"/>` +
    `<rect x="560" y="170" width="36" height="34" rx="5" fill="#31556b"/>` +
    oilCan +
    // crates and barrels below
    `<rect x="60" y="316" width="96" height="80" fill="${WOOD}"/>` +
    `<rect x="156" y="336" width="80" height="60" fill="${WOOD_DARK}"/>` +
    `<line x1="60" y1="356" x2="156" y2="356" stroke="${WOOD_DARK}" stroke-width="5"/>` +
    `<ellipse cx="660" cy="330" rx="42" ry="14" fill="${WOOD}"/>` +
    `<rect x="618" y="330" width="84" height="66" fill="${WOOD_DARK}"/>` +
    `<ellipse cx="660" cy="396" rx="42" ry="12" fill="${WOOD_DARK}"/>` +
    // rope coil
    `<circle cx="420" cy="420" r="30" fill="none" stroke="#8a6f47" stroke-width="10"/>` +
    `<circle cx="420" cy="420" r="14" fill="none" stroke="#8a6f47" stroke-width="8"/>` +
    stoolUnder +
    `</svg>`
  );
}

export function lampSvg(s) {
  const lit = s.flags.lampLit;
  const flame = lit
    ? `<ellipse cx="400" cy="212" rx="17" ry="30" fill="${AMBER}"/>` +
      `<ellipse cx="400" cy="220" rx="8" ry="17" fill="#ffe9b0"/>` +
      `<circle cx="400" cy="205" r="90" fill="${AMBER}" opacity="0.14"/>`
    : `<rect x="392" y="196" width="16" height="34" rx="4" fill="#20343a"/>`;
  const beam = lit
    ? `<g class="beam-anim"><polygon points="400,205 60,120 60,290" fill="${AMBER}" opacity="0.30"/>` +
      `<polygon points="400,205 740,120 740,290" fill="${AMBER}" opacity="0.18"/></g>`
    : "";
  const oilSheen = s.flags.lampFilled && !lit
    ? `<rect x="372" y="252" width="56" height="10" rx="4" fill="${AMBER}" opacity="0.8"/>`
    : "";
  return (
    `<svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" aria-label="Lamp Room">` +
    // open gallery: sea and sky behind everything
    `<rect width="800" height="500" fill="#081f2b"/>` +
    `<rect y="300" width="800" height="200" fill="#0a2c3a"/>` +
    stars([[70, 50], [180, 90], [640, 60], [720, 130], [300, 40], [520, 90]]) +
    `<circle cx="96" cy="70" r="20" fill="#f2e3bb"/>` +
    // the ship, small and in trouble
    `<g><polygon points="120,318 196,318 178,338 138,338" fill="#04161b"/>` +
    `<rect x="156" y="282" width="5" height="38" fill="#04161b"/>` +
    `<polygon points="161,284 161,314 188,314" fill="#9db8c4"/>` +
    `<circle cx="150" cy="306" r="3.5" fill="${AMBER}"/></g>` +
    // rocks
    `<polygon points="30,352 120,322 210,352 240,380 10,382" fill="#03141a"/>` +
    `<polygon points="600,356 700,330 790,358 800,384 580,384" fill="#03141a"/>` +
    beam +
    // gallery floor and railing
    `<rect y="392" width="800" height="108" fill="#0b2c36"/>` +
    `<rect y="386" width="800" height="8" fill="${WOOD_DARK}"/>` +
    `<g stroke="${WOOD_DARK}" stroke-width="7">` +
    `<line x1="20" y1="352" x2="300" y2="352"/><line x1="500" y1="352" x2="640" y2="352"/>` +
    `<line x1="40" y1="352" x2="40" y2="392"/><line x1="120" y1="352" x2="120" y2="392"/>` +
    `<line x1="200" y1="352" x2="200" y2="392"/><line x1="280" y1="352" x2="280" y2="392"/>` +
    `<line x1="540" y1="352" x2="540" y2="392"/><line x1="610" y1="352" x2="610" y2="392"/></g>` +
    // the great lamp on its pedestal
    `<rect x="356" y="330" width="88" height="62" fill="#173f49"/>` +
    `<rect x="340" y="318" width="120" height="14" fill="${WOOD_DARK}"/>` +
    `<rect x="366" y="238" width="68" height="82" fill="#122f38"/>` +
    oilSheen +
    `<rect x="356" y="150" width="88" height="92" rx="10" fill="rgba(190,225,235,0.20)" stroke="#31556b" stroke-width="5"/>` +
    flame +
    `<polygon points="348,150 452,150 428,118 372,118" fill="${WOOD_DARK}"/>` +
    // the bell on its stand, right side
    `<line x1="668" y1="120" x2="668" y2="392" stroke="${WOOD_DARK}" stroke-width="10"/>` +
    `<line x1="716" y1="120" x2="716" y2="392" stroke="${WOOD_DARK}" stroke-width="10"/>` +
    `<line x1="648" y1="112" x2="736" y2="112" stroke="${WOOD_DARK}" stroke-width="10"/>` +
    `<path d="M 692 128 q 26 8 24 40 l 8 22 -64 0 8 -22 q -2 -32 24 -40" fill="${AMBER}"/>` +
    `<circle cx="692" cy="198" r="7" fill="#8a641f"/>` +
    `<line x1="716" y1="190" x2="730" y2="290" stroke="#8a6f47" stroke-width="5"/>` +
    `</svg>`
  );
}

const always = () => true;

// Hotspot ids are the engine's vocabulary; labels are what the player reads.
export const SCENES = {
  bedroom: {
    svg: bedroomSvg,
    hotspots: [
      { id: "note", label: "Note on the desk", x: 58, y: 52, w: 13, h: 12, when: always },
      { id: "drawer", label: "Desk drawer", x: 56, y: 62, w: 17, h: 15, when: always },
      {
        id: "matches", label: "Take the MATCHES", x: 60, y: 57, w: 10, h: 9,
        when: (s) => s.flags.drawerOpen && !s.took.matches,
      },
      { id: "bed", label: "Your bed", x: 5, y: 55, w: 31, h: 30, when: always },
      { id: "nav", label: "To the Kitchen →", x: 84, y: 28, w: 15, h: 15, nav: "kitchen", when: always },
    ],
  },
  kitchen: {
    svg: kitchenSvg,
    hotspots: [
      { id: "cupboard", label: "Cupboard", x: 6, y: 16, w: 22, h: 32, when: always },
      {
        id: "tin", label: "Take the SARDINE TIN", x: 11, y: 29, w: 11, h: 12,
        when: (s) => s.flags.cupboardOpen && !s.took.tin,
      },
      {
        id: "cat", label: "Marmalade the cat", x: 56, y: 48, w: 18, h: 17,
        when: (s) => !s.flags.catFed,
      },
      {
        id: "cat", label: "Marmalade, at breakfast", x: 29, y: 76, w: 17, h: 15,
        when: (s) => s.flags.catFed,
      },
      { id: "stool", label: "Stool", x: 56, y: 66, w: 18, h: 17, when: (s) => !s.took.stool },
      { id: "nav", label: "← To the Bedroom", x: 1, y: 30, w: 15, h: 15, nav: "bedroom", when: always },
      { id: "nav", label: "To the Store Room →", x: 84, y: 30, w: 15, h: 15, nav: "store", when: always },
    ],
  },
  store: {
    svg: storeSvg,
    hotspots: [
      { id: "shelf", label: "The high shelf", x: 30, y: 9, w: 45, h: 17, when: always },
      { id: "oilcan", label: "Oil can", x: 61, y: 11, w: 10, h: 13, when: (s) => !s.took.oilcan },
      { id: "crates", label: "Crates", x: 7, y: 62, w: 25, h: 27, when: always },
      { id: "nav", label: "← To the Kitchen", x: 1, y: 34, w: 15, h: 15, nav: "kitchen", when: always },
      { id: "nav", label: "Up to the Lamp Room →", x: 84, y: 34, w: 15, h: 15, nav: "lamp", when: always },
    ],
  },
  lamp: {
    svg: lampSvg,
    hotspots: [
      { id: "lamp", label: "The great lamp", x: 38, y: 20, w: 24, h: 42, when: always },
      { id: "bell", label: "The bell", x: 79, y: 17, w: 14, h: 22, when: always },
      { id: "nav", label: "← Down to the Store Room", x: 1, y: 62, w: 16, h: 14, nav: "store", when: always },
    ],
  },
};

