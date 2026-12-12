/* Instruments Lab · theory instruments (drawings + what moves)
   Grey = does not vibrate. Family colour = the part that vibrates. */
(() => {
const PI = Math.PI;

/* ---------- drawing helpers ---------- */
const tube = (d, w = 10) =>
  `<path d="${d}" fill="none" stroke="var(--quiet)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#eef2f7" stroke-width="${w - 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
const glow = (x, y, w, h) => `<rect class="glow" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill:color-mix(in srgb,var(--fam) 13%,transparent)"/>`;
const tint = (k = 30) => `fill:color-mix(in srgb,var(--fam) ${k}%,#fff);stroke:var(--fam);stroke-width:1.6;stroke-linejoin:round`;
function keyboard(x0, y0, w, h, n) {
  const ww = w / n; let s = "";
  for (let i = 0; i < n; i++) s += `<rect x="${(x0 + i * ww).toFixed(1)}" y="${y0}" width="${ww.toFixed(1)}" height="${h}" rx="1.5" fill="#fff" stroke="var(--quiet)" stroke-width="1.2"/>`;
  for (let i = 0; i < n - 1; i++) if ([0, 1, 3, 4, 5].includes(i % 7))
    s += `<rect x="${(x0 + (i + 1) * ww - ww * 0.3).toFixed(1)}" y="${y0}" width="${(ww * 0.6).toFixed(1)}" height="${(h * 0.6).toFixed(1)}" rx="1.2" fill="var(--dark)"/>`;
  return s;
}
const holes = (xs, y, rx = 4.2, ry = 2.8) => `<g class="dk">${xs.map(x => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join("")}</g>`;

/* violin family f-holes, tailpiece, purfling (in the violin's own coordinates) */
const violinBody = `
  <use href="#vb" class="o" fill="url(#wood)"/>
  <use href="#vb" transform="translate(113 108) scale(.93) translate(-113 -108)" fill="none" stroke="#c3ccd9" stroke-width="1.4"/>
  <g fill="none" stroke="var(--dark)" stroke-width="1.8" stroke-linecap="round"><path d="M96,93 C104,87 116,97 126,90"/><path d="M96,123 C104,129 116,119 126,126"/></g>
  <g class="dk"><circle cx="96" cy="93" r="2.1"/><circle cx="126" cy="90" r="2.1"/><circle cx="96" cy="123" r="2.1"/><circle cx="126" cy="126" r="2.1"/></g>
  <path class="dk" d="M34,101 L72,102.5 Q75,108 72,113.5 L34,115 Q30,108 34,101 Z"/>`;
const bow = (x) => `<g class="bow">
  <path d="M${x},6 Q${x - 8},100 ${x + 10},198" fill="none" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
  <path d="M${x + 4},10 L${x + 15},192" fill="none" stroke="#b6bfcc" stroke-width="2" stroke-linecap="round"/>
  <rect x="${x + 6}" y="186" width="14" height="18" rx="3" fill="var(--ink)" transform="rotate(-4 ${x + 13} 195)"/></g>`;

const WIND_TAG = "In this case, the air inside vibrates";
const STR_TAG = "In this case, the strings vibrate";
const MEM_TAG = "In this case, the membrane vibrates";
const ELEC_TAG = "In this case, the loudspeaker vibrates";

/* harp strings: between the neck and the soundbox */
const harpX = [154, 168, 182, 196, 210, 224, 238, 252];
const harpStrings = harpX.map(x => [x, 36 + 0.1707 * (x - 128), x, 182 - 0.871 * (x - 143)]);

window.THEORY = [

/* =============== WIND · WOODWIND =============== */
{ key: "recorder", name: "Recorder", family: "wind", path: ["Wind", "woodwind", "bevelled mouthpiece"],
  what: "The air inside the tube vibrates.", how: "The air hits a bevelled mouthpiece.",
  es: "Vibra el aire dentro del tubo. El aire choca contra el bisel.",
  alt: "When you blow, the air hits a sharp edge and the air inside the tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 200, "middle"], arrow: [236, 182, 136], labels: [["bevelled mouthpiece", 112, 74]],
  svg: `<ellipse class="ground" cx="205" cy="166" rx="180" ry="7"/>
    <path class="o" fill="url(#tube)" d="M14,108 C14,98 24,92 46,90 L84,88 L84,144 L46,142 C26,140 14,128 14,118 Z"/>
    <path class="o" fill="url(#tube)" d="M84,88 L332,92 L332,140 L84,144 Z"/>
    <path class="o" fill="url(#tube)" d="M332,92 L366,93 C376,92 384,88 388,86 L388,146 C384,144 376,140 366,139 L332,140 Z"/>
    <rect class="o shade" x="80" y="86" width="9" height="60" rx="3"/>
    <rect class="o shade" x="328" y="90" width="9" height="52" rx="3"/>
    <path class="ln" d="M16,111 L92,111"/>
    <rect class="dk" x="92" y="88.5" width="16" height="9" rx="1.5"/>
    <path fill="var(--dark)" d="M108,88.5 L108,97.5 L122,89.5 Z"/>
    ${holes([166, 196, 226, 262, 290, 316], 97, 5, 3.2)}${holes([352, 362], 99, 3.6, 2.6)}
    ${glow(110, 104, 270, 26)}`,
  anim: [{ type: "air", a: [116, 117], b: [376, 117], amp: 6.5 }, { type: "jet", from: [18, 111], edge: [110, 99] }] },

{ key: "clarinet", name: "Clarinet", family: "wind", path: ["Wind", "woodwind", "single reed"],
  what: "The air inside the tube vibrates.", how: "The air makes a single reed vibrate.",
  es: "Vibra el aire dentro del tubo. El aire hace vibrar una caña simple.",
  alt: "When you blow, one reed vibrates against the mouthpiece and the air inside the tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 196, "middle"], arrow: [236, 178, 126], labels: [["single reed", 40, 150]],
  svg: `<ellipse class="ground" cx="205" cy="162" rx="182" ry="7"/>
    <path class="o" fill="url(#tube)" d="M12,106 C12,101 16,99 22,98 L62,96 L62,124 L22,120 C16,119 12,115 12,110 Z"/>
    <rect class="o shade" x="40" y="94" width="12" height="32" rx="3"/>
    <path class="reed" style="${tint(35)}" d="M16,119 L60,123.5 L60,127.5 L18,122.5 Z"/>
    <rect class="o" fill="url(#tube)" x="62" y="95" width="26" height="30" rx="5"/>
    <path class="o" fill="url(#tube)" d="M88,99 L330,99 L330,123 L88,123 Z"/>
    <rect class="o shade" x="204" y="96" width="9" height="30" rx="3"/>
    <path class="o" fill="url(#tube)" d="M330,99 L346,99 C366,97 380,88 388,80 L388,142 C380,134 366,125 346,123 L330,123 Z"/>
    <path class="ln" d="M104,117 L320,117"/>
    ${holes([118, 140, 162, 236, 258, 280], 104)}
    <g fill="none" stroke="var(--dark)" stroke-width="1.4"><circle cx="140" cy="104" r="6.5"/><circle cx="258" cy="104" r="6.5"/><circle cx="280" cy="104" r="6.5"/></g>
    <g class="dk"><rect x="186" y="114" width="12" height="5" rx="2"/><rect x="300" y="113" width="16" height="6" rx="2.5"/></g>
    ${glow(90, 101, 292, 20)}`,
  anim: [{ type: "air", a: [92, 111], b: [382, 111], amp: 5.5, lam: 52 }, { type: "osc", sel: ".reed", pivot: [60, 125], deg: 3.5, hz: 14 }] },

{ key: "oboe", name: "Oboe", family: "wind", path: ["Wind", "woodwind", "double reed"],
  what: "The air inside the tube vibrates.", how: "The air makes a double reed vibrate.",
  es: "Vibra el aire dentro del tubo. El aire hace vibrar una caña doble.",
  alt: "When you blow, two reeds vibrate against each other and the air inside the tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 196, "middle"], arrow: [236, 178, 124], labels: [["double reed", 20, 88, "start"]],
  svg: `<ellipse class="ground" cx="205" cy="160" rx="182" ry="7"/>
    <path class="reed-a" style="${tint(35)}" d="M8,106.6 L32,103.5 L32,108.6 L8,109 Z"/>
    <path class="reed-b" style="${tint(35)}" d="M8,111 L32,111.4 L32,116.5 L8,113.4 Z"/>
    <rect class="o shade" x="30" y="102" width="18" height="16" rx="3"/>
    <path class="o" fill="url(#tube)" d="M48,103.5 L180,101 L180,119 L48,116.5 Z"/>
    <path class="o" fill="url(#tube)" d="M180,101 L320,99 L320,121 L180,119 Z"/>
    <path class="o" fill="url(#tube)" d="M320,99 C340,98 352,95 362,93 C374,91 382,92 386,93 L386,127 C382,128 374,129 362,127 C352,125 340,122 320,121 Z"/>
    <rect class="o shade" x="176" y="98" width="8" height="24" rx="3"/><rect class="o shade" x="316" y="96" width="8" height="28" rx="3"/>
    <path class="ln" d="M64,114 L300,114"/><path class="ln" d="M90,106 L170,106"/>
    ${holes([84, 106, 128, 212, 236, 260], 105.5, 3.6, 2.4)}
    <g fill="none" stroke="var(--dark)" stroke-width="1.3"><circle cx="106" cy="105.5" r="5.5"/><circle cx="236" cy="105.5" r="5.5"/></g>
    <g class="dk"><rect x="150" y="111.5" width="12" height="5" rx="2"/><rect x="280" y="111.5" width="14" height="5" rx="2"/><rect x="296" y="104" width="10" height="5" rx="2"/></g>
    ${glow(50, 101, 334, 18)}`,
  anim: [{ type: "air", a: [52, 110], b: [382, 110], amp: 4.5, lam: 50 },
         { type: "osc", sel: ".reed-a", pivot: [32, 106], deg: 4, hz: 16 },
         { type: "osc", sel: ".reed-b", pivot: [32, 114], deg: 4, hz: 16, phase: PI }] },

{ key: "bassoon", name: "Bassoon", family: "wind", path: ["Wind", "woodwind", "double reed"],
  what: "The air inside the tube vibrates.", how: "The air makes a double reed vibrate.",
  es: "Vibra el aire dentro del tubo. El aire hace vibrar una caña doble.",
  alt: "When you blow, two reeds vibrate against each other and the air inside the long folded tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 196, "middle"], arrow: [236, 178, 126], labels: [["double reed", 14, 34, "start"]],
  svg: `<ellipse class="ground" cx="205" cy="152" rx="182" ry="7"/>
    <path class="o" fill="url(#tube)" d="M34,84 L330,84 L330,102 L34,102 Z"/>
    <path class="o" fill="url(#tube)" d="M16,80 C16,77 18,76 22,76 L40,78 L40,108 L22,110 C18,110 16,109 16,106 Z"/>
    <rect class="o shade" x="36" y="80" width="8" height="26" rx="3"/>
    <path class="o" fill="url(#tube)" d="M120,104 L330,104 L330,124 L120,124 Z"/>
    <rect class="o shade" x="118" y="101" width="9" height="26" rx="3"/>
    <path class="o" fill="url(#tube)" d="M326,80 L354,80 Q374,80 374,100 L374,110 Q374,130 354,130 L326,130 Z"/>
    <rect class="o shade" x="322" y="78" width="9" height="54" rx="3"/>
    ${holes([158, 182, 206], 114, 4.2, 3)}${holes([250, 290], 93, 3.6, 2.4)}
    <path class="ln" d="M60,90 L300,90"/><path class="ln" d="M140,119 L316,119"/>
    <g class="dk"><rect x="232" y="108" width="14" height="5" rx="2"/><rect x="344" y="100" width="12" height="6" rx="2.5"/><rect x="96" y="94" width="14" height="5" rx="2"/></g>
    <path d="M124,108 C100,108 98,74 76,60 C64,52 54,50 46,50.5" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round"/>
    <path d="M124,108 C100,108 98,74 76,60 C64,52 54,50 46,50.5" fill="none" stroke="#eef2f7" stroke-width="2.2" stroke-linecap="round"/>
    <path class="reed-a" style="${tint(35)}" d="M20,47.5 L42,45.5 L42,50 L20,50 Z"/>
    <path class="reed-b" style="${tint(35)}" d="M20,52 L42,51 L42,55.5 L20,54.5 Z"/>
    <rect class="o shade" x="38" y="44" width="10" height="13" rx="2.5"/>
    ${glow(120, 105, 236, 18)}${glow(40, 84, 300, 18)}`,
  anim: [{ type: "air", a: [128, 114], b: [350, 114], amp: 4.5, lam: 50 },
         { type: "air", a: [350, 93], b: [44, 93], amp: 4.5, lam: 50 },
         { type: "osc", sel: ".reed-a", pivot: [42, 48], deg: 4, hz: 11 },
         { type: "osc", sel: ".reed-b", pivot: [42, 53], deg: 4, hz: 11, phase: PI }] },

/* =============== WIND · BRASS =============== */
{ key: "trumpet", name: "Trumpet", family: "wind", path: ["Wind", "brass"],
  what: "The air inside the tube vibrates.", how: "The player's lips vibrate in the mouthpiece.",
  es: "Vibra el aire dentro del tubo. Los labios del músico vibran en la boquilla.",
  alt: "When you blow, your lips buzz in the mouthpiece and the air inside the tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 196, "middle"], arrow: [236, 178, 106], labels: [["lips", 6, 82, "start"]],
  svg: `<ellipse class="ground" cx="210" cy="170" rx="180" ry="7"/>
    ${tube("M104,100 L104,100 M172,132 L104,132 A16,16 0 0 1 104,100", 10)}
    ${tube("M219,140 L219,156 A8,8 0 0 0 235,156 L235,128 L226,128", 9)}
    ${tube("M40,100 L172,100", 10)}
    ${tube("M226,100 L302,100", 10)}
    <path class="o" fill="url(#tube)" d="M300,93 C330,91 352,80 384,52 L384,148 C352,120 330,109 300,107 Z"/>
    <ellipse class="o shade" cx="384" cy="100" rx="5" ry="48"/>
    <g class="o" fill="url(#shell)"><rect x="172" y="82" width="15" height="60" rx="3"/><rect x="192" y="82" width="15" height="60" rx="3"/><rect x="212" y="82" width="15" height="60" rx="3"/></g>
    <g class="ln" stroke-width="2.4"><path d="M179.5,82 L179.5,70"/><path d="M199.5,82 L199.5,70"/><path d="M219.5,82 L219.5,70"/></g>
    <g class="o body-fill"><ellipse cx="179.5" cy="68" rx="7" ry="3"/><ellipse cx="199.5" cy="68" rx="7" ry="3"/><ellipse cx="219.5" cy="68" rx="7" ry="3"/></g>
    <path class="o shade" d="M16,93 L24,95 L42,97.5 L42,102.5 L24,105 L16,107 Z"/>
    <path class="lip-u" style="${tint(40)}" d="M3,91 C7,89 11,91 13,96 L3,98.5 Z"/>
    <path class="lip-d" style="${tint(40)}" d="M3,101.5 L13,104 C11,109 7,111 3,109 Z"/>
    ${glow(40, 92, 340, 16)}`,
  anim: [{ type: "air", a: [44, 100], b: [380, 100], amp: 5 },
         { type: "shift", sel: ".lip-u", axis: [0, -1], px: 1.6, hz: 18 },
         { type: "shift", sel: ".lip-d", axis: [0, 1], px: 1.6, hz: 18 }] },

{ key: "trombone", name: "Trombone", family: "wind", path: ["Wind", "brass"],
  what: "The air inside the tube vibrates.", how: "The player's lips vibrate in the mouthpiece.",
  es: "Vibra el aire dentro del tubo. Los labios del músico vibran en la boquilla.",
  alt: "When you blow, your lips buzz in the mouthpiece and the air inside the long tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 196, "middle"], arrow: [236, 180, 144], labels: [["lips", 84, 100, "end"]],
  svg: `<ellipse class="ground" cx="210" cy="170" rx="180" ry="7"/>
    ${tube("M130,138 L64,138 A32,32 0 0 1 64,74 L224,74", 10)}
    <path class="o" fill="url(#tube)" d="M222,67 C248,65 266,56 292,30 L292,118 C266,92 248,83 222,81 Z"/>
    <ellipse class="o shade" cx="292" cy="74" rx="5" ry="44"/>
    <path class="ln" stroke-width="3" d="M176,78 L176,108"/>
    ${tube("M112,112 L362,112 A13,13 0 0 1 362,138 L130,138", 10)}
    <g class="ln" stroke-width="4"><path d="M300,112 L300,138"/><path d="M146,112 L146,138"/></g>
    <path class="o shade" d="M96,106 L102,107.5 L114,109.5 L114,114.5 L102,116.5 L96,118 Z"/>
    <path class="lip-u" style="${tint(40)}" d="M86,104 C90,102 94,104 96,109 L86,111 Z"/>
    <path class="lip-d" style="${tint(40)}" d="M86,113 L96,115 C94,120 90,122 86,120 Z"/>
    ${glow(112, 105, 266, 14)}${glow(60, 67, 230, 14)}`,
  anim: [{ type: "air", a: [116, 112], b: [366, 112], amp: 4.5 },
         { type: "air", a: [72, 74], b: [288, 74], amp: 4.5 },
         { type: "shift", sel: ".lip-u", axis: [0, -1], px: 1.6, hz: 14 },
         { type: "shift", sel: ".lip-d", axis: [0, 1], px: 1.6, hz: 14 }] },

/* =============== STRINGS · BOWED =============== */
{ key: "violin", name: "Violin", family: "strings", path: ["Strings", "bowed"],
  what: "The stretched strings vibrate.", how: "A bow rubs the strings.",
  es: "Vibran las cuerdas tensas. Un arco frota las cuerdas.",
  alt: "The bow rubs the strings and the strings vibrate.",
  tag: STR_TAG, tagAt: [386, 196, "end"], arrow: [262, 178, 118], labels: [["bow", 148, 22, "start"]],
  svg: `<ellipse class="ground" cx="190" cy="170" rx="170" ry="7"/>
    ${violinBody}
    <path class="dk" opacity=".85" d="M36,122 C40,138 56,144 70,140 L66,128 C56,130 46,128 40,120 Z"/>
    <path class="dk" d="M142,101 L300,102.5 L300,113.5 L142,115 Z"/>
    <path class="o body-fill" d="M300,102.5 L338,103.5 L338,112.5 L300,113.5 Z"/>
    <g class="dk"><rect x="310" y="96" width="4" height="7" rx="1.5"/><rect x="326" y="96" width="4" height="7" rx="1.5"/><rect x="318" y="113" width="4" height="7" rx="1.5"/><rect x="332" y="113" width="4" height="7" rx="1.5"/></g>
    <circle class="o body-fill" cx="350" cy="108" r="11"/>
    <path class="ln" d="M350,108 m-6,0 a6,6 0 1,1 6,6 a3.5,3.5 0 1,1 -3.5,-3.5"/>
    <g class="ln" stroke-width="1.3"><path d="M72,103 L111,103"/><path d="M72,106.6 L111,106.6"/><path d="M72,110.2 L111,110.2"/><path d="M72,113.8 L111,113.8"/></g>
    <path class="o shade" d="M108,97 L115,97 L116,119 L107,119 Z"/>`,
  top: bow(124),
  anim: [{ type: "strings", list: [103, 106.6, 110.2, 113.8].map(y => [112, y, 300, y]), mode: "bow", amp: 3 },
         { type: "shift", sel: ".bow", axis: [0.06, 1], px: 22, hz: 0.55 }] },

{ key: "cello", name: "Cello", family: "strings", path: ["Strings", "bowed"],
  what: "The stretched strings vibrate.", how: "A bow rubs the strings.",
  es: "Vibran las cuerdas tensas. Un arco frota las cuerdas.",
  alt: "A big violin that stands on the floor. The bow rubs the strings and the strings vibrate.",
  tag: STR_TAG, tagAt: [386, 196, "end"], arrow: [262, 178, 118], labels: [["bow", 164, 22, "start"], ["endpin", 2, 96, "start"]],
  svg: `<ellipse class="ground" cx="196" cy="176" rx="190" ry="7"/>
    <path d="M4,108 L30,108" stroke="var(--dark)" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(-6 108) scale(1.18 1.12) translate(0 -108)">${violinBody}</g>
    <path class="dk" d="M160,100.5 L306,102 L306,115 L160,116.5 Z"/>
    <path class="o body-fill" d="M306,102 L334,103 L334,113 L306,114 Z"/>
    <g class="dk"><rect x="314" y="95" width="4" height="8" rx="1.5"/><rect x="326" y="95" width="4" height="8" rx="1.5"/><rect x="320" y="113" width="4" height="8" rx="1.5"/><rect x="330" y="113" width="4" height="8" rx="1.5"/></g>
    <circle class="o body-fill" cx="346" cy="108" r="12"/>
    <path class="ln" d="M346,108 m-6.5,0 a6.5,6.5 0 1,1 6.5,6.5 a3.8,3.8 0 1,1 -3.8,-3.8"/>
    <g class="ln" stroke-width="1.4"><path d="M79,102.5 L125,102.5"/><path d="M79,106.5 L125,106.5"/><path d="M79,110.5 L125,110.5"/><path d="M79,114.5 L125,114.5"/></g>
    <path class="o shade" d="M122,95 L130,95 L131,122 L121,122 Z"/>`,
  top: bow(140),
  anim: [{ type: "strings", list: [102.5, 106.5, 110.5, 114.5].map(y => [131, y, 306, y]), mode: "bow", amp: 3.4, hz: 3.6, sw: 1.9 },
         { type: "shift", sel: ".bow", axis: [0.06, 1], px: 22, hz: 0.45 }] },

/* =============== STRINGS · PLUCKED =============== */
{ key: "guitar", name: "Guitar", family: "strings", path: ["Strings", "plucked"],
  what: "The stretched strings vibrate.", how: "Fingers or a pick pluck the strings.",
  es: "Vibran las cuerdas tensas. Los dedos o una púa pulsan las cuerdas.",
  alt: "The fingers pluck the strings and the strings vibrate.",
  tag: STR_TAG, tagAt: [236, 194, "middle"], arrow: [270, 176, 120],
  svg: `<ellipse class="ground" cx="200" cy="174" rx="186" ry="7"/>
    <path id="g-body" class="o" fill="url(#wood)" d="M18,108 C18,72 40,56 72,56 C100,56 116,68 128,78 C134,82 140,82 146,76 C156,66 170,62 184,64 C204,67 214,86 214,108 C214,130 204,149 184,152 C170,154 156,150 146,140 C140,134 134,134 128,138 C116,148 100,160 72,160 C40,160 18,144 18,108 Z"/>
    <use href="#g-body" transform="translate(116 108) scale(.95) translate(-116 -108)" fill="none" stroke="#c3ccd9" stroke-width="1.4"/>
    <circle cx="168" cy="108" r="23" fill="none" stroke="#c3ccd9" stroke-width="3"/>
    <circle cx="168" cy="108" r="17" fill="var(--dark)"/>
    <rect class="dk" x="52" y="92" width="11" height="32" rx="3"/>
    <path class="dk" d="M200,99 L334,99.5 L334,118.5 L200,119 Z"/>
    <g stroke="#9aa6b8" stroke-width="1.3">${[222, 234, 245, 255, 264, 273, 281, 289, 296, 303, 310].map(x => `<path d="M${x},99.5 L${x},118.5"/>`).join("")}</g>
    <path class="o body-fill" d="M334,97 L380,92 Q388,92 388,100 L388,118 Q388,126 380,126 L334,121 Z"/>
    <g class="dk">${[346, 360, 374].map(x => `<rect x="${x - 2}" y="86" width="5" height="8" rx="2"/><rect x="${x - 2}" y="124" width="5" height="8" rx="2"/>`).join("")}</g>`,
  top: `<path class="pick" d="M-6,-6 L7,0 L-6,6 Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" opacity="0"/>`,
  anim: [{ type: "strings", list: [0, 1, 2, 3, 4, 5].map(i => [58, 101.5 + i * 3, 334, 101.5 + i * 3]), mode: "strum", amp: 2.6, T: 1.6,
           plucker: { sel: ".pick", path: [[112, 92], [112, 126]] } }] },

{ key: "harp", name: "Harp", family: "strings", path: ["Strings", "plucked"],
  what: "The stretched strings vibrate.", how: "Fingers pluck the open strings.",
  es: "Vibran las cuerdas tensas. Los dedos pulsan las cuerdas al aire.",
  alt: "The fingers pluck the strings one by one and each string vibrates.",
  tag: STR_TAG, tagAt: [394, 18, "end"],
  svg: `<ellipse class="ground" cx="200" cy="197" rx="120" ry="6"/>
    <path class="o shade" d="M100,186 L166,186 L172,196 L94,196 Z"/>
    <path class="o" fill="url(#wood)" d="M112,188 L112,40 Q112,26 122,24 L130,24 L130,188 Z"/>
    <rect class="o shade" x="107" y="18" width="28" height="10" rx="4"/>
    <path d="M126,32 L296,61" stroke="var(--quiet)" stroke-width="12" stroke-linecap="round"/>
    <path d="M126,32 L296,61" stroke="#eef2f7" stroke-width="8" stroke-linecap="round"/>
    <path class="o" fill="url(#wood)" d="M132,186 L156,193 L302,68 L286,56 Z"/>
    <g class="dk">${harpStrings.map(s => `<circle cx="${s[0]}" cy="${(s[3] + 2).toFixed(1)}" r="2"/>`).join("")}</g>`,
  top: `<g class="pluck" opacity="0"><circle r="5.5" fill="var(--ink)"/></g>`,
  anim: [{ type: "strings", list: harpStrings, mode: "seq", amp: 3.4, T: 0.55, decay: 1.6, hz: 4.4, dhz: 0.5,
           plucker: { sel: ".pluck", at: 0.55 } }] },

/* =============== PERCUSSION · IDIOPHONES =============== */
{ key: "xylophone", name: "Xylophone", family: "perc", path: ["Percussion", "idiophone"],
  what: "The wooden bars vibrate: the instrument's own body.", how: "Sticks strike the wooden bars.",
  es: "Vibran las láminas de madera: el propio cuerpo del instrumento. Unas baquetas golpean las láminas.",
  alt: "The mallet hits a wooden bar and the bar itself vibrates.",
  tag: "In this case, the wooden bars vibrate", tagAt: [200, 206, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="190" rx="180" ry="6"/>
    <g class="ln" stroke-width="4"><path d="M44,138 L30,188"/><path d="M58,138 L72,188"/><path d="M344,138 L330,188"/><path d="M358,138 L370,188"/></g>
    <rect class="o shade" x="16" y="96" width="368" height="8" rx="3"/>
    <rect class="o shade" x="16" y="132" width="368" height="8" rx="3"/>
    ${[...Array(9).keys()].map(i => { const h = 92 - i * 6, x = 28 + i * 39, y = 118 - h / 2;
      return `<g class="${i === 3 ? "bar-hit" : ""}"><rect x="${x}" y="${y}" width="31" height="${h}" rx="4" style="${tint(12)};stroke-width:2"/>` +
        `<circle cx="${x + 15.5}" cy="${118 - h * 0.28}" r="2" fill="var(--dark)"/><circle cx="${x + 15.5}" cy="${118 + h * 0.28}" r="2" fill="var(--dark)"/></g>`; }).join("")}`,
  top: `<g class="mallet"><path d="M178,104 L330,36" stroke="var(--ink)" stroke-width="3.4" stroke-linecap="round"/><circle cx="174" cy="106" r="9" fill="var(--ink)"/></g>`,
  anim: [{ type: "body", sel: ".bar-hit", kind: "y", cx: 160.5, cy: 118, amp: 0.045, hz: 14, decay: 2.6, marks: [[160.5, 79, -90], [160.5, 157, 90]] },
         { type: "hitter", sel: ".mallet", pivot: [330, 36], deg: 22, T: 1.25 }] },

{ key: "triangle", name: "Triangle", family: "perc", path: ["Percussion", "idiophone"],
  what: "The metal body vibrates.", how: "A beater strikes the metal bar.",
  es: "Vibra el cuerpo de metal. Una varilla golpea la barra de metal.",
  alt: "The beater hits the metal triangle and the triangle itself vibrates.",
  tag: "In this case, the metal triangle vibrates", tagAt: [200, 198, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="176" rx="90" ry="5"/>
    <path class="ln" d="M200,10 L200,40"/>
    <rect class="dk" x="193" y="2" width="14" height="9" rx="2.5"/>
    <g class="tri"><path d="M142,140 L200,38 L264,150 L150,150" fill="none" stroke="var(--fam)" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"/>
      <path d="M142,140 L200,38 L264,150 L150,150" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".45"/></g>`,
  top: `<g class="beater"><path d="M246,110 L352,74" stroke="var(--ink)" stroke-width="3.4" stroke-linecap="round"/><path d="M350,75 L372,67" stroke="var(--ink)" stroke-width="7" stroke-linecap="round"/></g>`,
  anim: [{ type: "body", sel: ".tri", kind: "pulse", cx: 204, cy: 112, amp: 0.03, hz: 16, decay: 2.2, marks: [[268, 154, 35], [138, 144, 150], [200, 34, -90]] },
         { type: "hitter", sel: ".beater", pivot: [368, 68], deg: 22, T: 1.25 }] },

/* =============== PERCUSSION · MEMBRANOPHONES =============== */
{ key: "drum", name: "Drum", family: "perc", path: ["Percussion", "membranophone"],
  what: "A stretched membrane vibrates.", how: "Hands or beaters strike the membrane.",
  es: "Vibra una membrana tensa. Las manos o unas baquetas golpean la membrana.",
  alt: "The stick hits the membrane and the membrane vibrates.",
  tag: MEM_TAG, tagAt: [200, 204, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="176" rx="120" ry="8"/>
    <path class="o" fill="url(#shell)" d="M110,94 L110,158 A90,20 0 0 0 290,158 L290,94"/>
    <path class="o shade" d="M108,152 L108,160 A92,21 0 0 0 292,160 L292,152 A92,21 0 0 1 108,152 Z"/>
    <g class="ln"><path d="M128,108 L128,122"/><path d="M162,112 L162,128"/><path d="M200,114 L200,130"/><path d="M238,112 L238,128"/><path d="M272,108 L272,122"/></g>
    <g class="dk"><rect x="124" y="120" width="8" height="14" rx="3"/><rect x="158" y="126" width="8" height="14" rx="3"/><rect x="196" y="128" width="8" height="14" rx="3"/><rect x="234" y="126" width="8" height="14" rx="3"/><rect x="268" y="120" width="8" height="14" rx="3"/></g>
    <g class="mem"><ellipse cx="200" cy="94" rx="90" ry="20" style="fill:color-mix(in srgb,var(--fam) 12%,#fff);stroke:var(--fam);stroke-width:3"/></g>`,
  top: `<path class="o" fill="none" stroke-width="3" d="M108,95 A92,22 0 0 0 292,95"/>
    <g class="stick"><path d="M200,92 L342,74 L344,81 L201,96 Z" fill="var(--ink)"/><ellipse cx="199" cy="94" rx="6" ry="4.5" fill="var(--ink)"/></g>`,
  anim: [{ type: "membrane", sel: ".mem", cx: 200, cy: 94, rx: 90, ry: 20 },
         { type: "hitter", sel: ".stick", pivot: [343, 77], deg: 36 }] },

{ key: "timpani", name: "Timpani", family: "perc", path: ["Percussion", "membranophone"],
  what: "A stretched membrane vibrates.", how: "Beaters strike the membrane.",
  es: "Vibra una membrana tensa. Unas baquetas golpean la membrana.",
  alt: "A big copper bowl with a membrane on top. The mallet hits the membrane and the membrane vibrates.",
  tag: MEM_TAG, tagAt: [200, 206, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="190" rx="124" ry="6"/>
    <g class="ln" stroke-width="4"><path d="M134,150 L114,186"/><path d="M266,150 L286,186"/><path d="M200,166 L200,186"/></g>
    <rect class="dk" x="212" y="180" width="36" height="8" rx="3"/>
    <path class="o" fill="url(#shell)" d="M90,86 C92,136 138,170 200,170 C262,170 308,136 310,86 Z"/>
    <g class="ln">${[104, 140, 180, 220, 260, 296].map((x, i) => `<path d="M${x},${[100, 108, 111, 111, 108, 100][i]} L${x},${[118, 128, 132, 132, 128, 118][i]}"/>`).join("")}</g>
    <path class="o shade" d="M88,86 L88,94 A112,24 0 0 0 312,94 L312,86 A112,24 0 0 1 88,86 Z"/>
    <g class="mem"><ellipse cx="200" cy="84" rx="108" ry="22" style="fill:color-mix(in srgb,var(--fam) 12%,#fff);stroke:var(--fam);stroke-width:3"/></g>`,
  top: `<path class="o" fill="none" stroke-width="3" d="M88,86 A112,24 0 0 0 312,86"/>
    <g class="mallet"><path d="M158,84 L330,70" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round"/><circle cx="151" cy="85" r="9" fill="#f4f7fb" stroke="var(--ink)" stroke-width="2.4"/></g>`,
  anim: [{ type: "membrane", sel: ".mem", cx: 200, cy: 84, rx: 108, ry: 22, decay: 2.6, T: 1.5 },
         { type: "hitter", sel: ".mallet", pivot: [330, 70], deg: 24, T: 1.5 }] },

{ key: "bassdrum", name: "Bass drum", family: "perc", path: ["Percussion", "membranophone"],
  what: "A stretched membrane vibrates.", how: "A pedal beater strikes the membrane.",
  es: "Vibra una membrana tensa. La maza del pedal golpea la membrana.",
  alt: "The bass drum of a drum kit. The foot presses the pedal, the beater hits the membrane and the membrane vibrates.",
  tag: MEM_TAG, tagAt: [236, 206, "middle"], labels: [["pedal", 70, 168]],
  svg: `<ellipse class="ground" cx="210" cy="192" rx="180" ry="6"/>
    <g class="ln" stroke-width="3.4"><path d="M300,160 L330,190"/><path d="M240,176 L252,190"/></g>
    <path class="o" fill="url(#shell)" d="M170,22 L300,22 A30,78 0 0 1 300,178 L170,178 Z"/>
    <g class="ln">${[34, 62, 138, 166].map(y => `<path d="M178,${y} L292,${y}"/>`).join("")}</g>
    <g class="dk">${[34, 62, 138, 166].map(y => `<rect x="227" y="${y - 3.5}" width="16" height="7" rx="3"/>`).join("")}</g>
    <g class="mem"><ellipse cx="170" cy="100" rx="30" ry="78" style="fill:color-mix(in srgb,var(--fam) 12%,#fff);stroke:var(--fam);stroke-width:3"/></g>
    <path class="o shade" d="M30,190 L122,190 L122,186 L30,186 Z"/>
    <path class="ln" stroke-width="3.4" d="M114,186 L114,150"/>
    <rect class="dk" x="106" y="144" width="16" height="12" rx="3"/>`,
  top: `<ellipse cx="170" cy="100" rx="33" ry="81" fill="none" stroke="var(--quiet)" stroke-width="4"/>
    <g class="foot"><path d="M38,186 L108,172 L110,178 L40,190 Z" fill="var(--dark)"/><circle cx="38" cy="188" r="3.5" fill="var(--ink)"/></g>
    <g class="beater"><path d="M114,150 L152,102" stroke="var(--ink)" stroke-width="3.4" stroke-linecap="round"/>
      <ellipse cx="155" cy="98" rx="8" ry="10" transform="rotate(38 155 98)" fill="#f4f7fb" stroke="var(--ink)" stroke-width="2.4"/></g>`,
  anim: [{ type: "membrane", sel: ".mem", cx: 170, cy: 100, rx: 30, ry: 78, axis: "x", stiff: 20, decay: 2.8, T: 1.4 },
         { type: "hitter", sel: ".beater", pivot: [114, 150], deg: 32, T: 1.4, dir: -1 },
         { type: "hitter", sel: ".foot", pivot: [38, 188], deg: 9, T: 1.4, dir: -1 }] },

/* =============== ELECTROPHONES =============== */
{ key: "synth", name: "Synthesizer", family: "elec", path: ["Electrophones"],
  what: "The loudspeaker vibrates.", how: "Electronic circuits create the signal for the speaker.",
  es: "Vibra el altavoz. Unos circuitos electrónicos crean la señal para el altavoz.",
  alt: "An electronic circuit makes the sound and the loudspeaker vibrates.",
  tag: ELEC_TAG, tagAt: [200, 198, "middle"], labels: [["signal", 262, 84]],
  svg: `<ellipse class="ground" cx="196" cy="172" rx="184" ry="7"/>
    <path class="o" fill="url(#tube)" d="M14,98 Q14,86 26,86 L212,86 Q224,86 224,98 L224,160 Q224,166 218,166 L20,166 Q14,166 14,160 Z"/>
    <circle class="o body-fill" cx="36" cy="104" r="8"/><path class="ln" stroke="var(--dark)" d="M36,104 L36,97"/>
    <circle class="o body-fill" cx="60" cy="104" r="8"/><path class="ln" stroke="var(--dark)" d="M60,104 L65,98"/>
    <circle class="o body-fill" cx="84" cy="104" r="8"/><path class="ln" stroke="var(--dark)" d="M84,104 L77,99"/>
    <rect x="112" y="95" width="98" height="20" rx="4" fill="var(--dark)"/>
    <path class="screen" d="" fill="none" stroke="#b9a3e3" stroke-width="2" stroke-linecap="round"/>
    ${keyboard(20, 122, 198, 40, 14)}
    <path class="ln cable" stroke-width="2.6" d="M224,128 C262,128 258,92 300,100"/>
    <rect class="o" fill="url(#tube)" x="300" y="58" width="78" height="110" rx="10"/>
    <circle class="o shade" cx="339" cy="113" r="32"/>
    <g class="cone"><circle cx="339" cy="113" r="26" fill="url(#cone)" style="stroke:var(--fam);stroke-width:3"/>
      <circle cx="339" cy="113" r="8" style="fill:color-mix(in srgb,var(--fam) 30%,#fff);stroke:var(--fam);stroke-width:2"/></g>`,
  anim: [{ type: "speaker", cone: ".cone", cable: ".cable", center: [339, 113], screen: ".screen", screenBox: [116, 105, 90] }] },

{ key: "epiano", name: "Electric piano", family: "elec", path: ["Electrophones"],
  what: "The loudspeaker vibrates.", how: "We press a key and an electronic circuit makes the sound.",
  es: "Vibra el altavoz. Al pulsar una tecla, un circuito electrónico genera el sonido.",
  alt: "It has keys like a piano, but an electronic circuit makes the sound and the loudspeaker vibrates.",
  tag: ELEC_TAG, tagAt: [200, 204, "middle"], labels: [["signal", 296, 174]],
  svg: `<ellipse class="ground" cx="200" cy="190" rx="190" ry="6"/>
    <g class="ln" stroke-width="3.4"><path d="M44,152 L96,188"/><path d="M96,152 L44,188"/><path d="M186,152 L238,188"/><path d="M238,152 L186,188"/></g>
    <path class="o" fill="url(#tube)" d="M10,100 Q10,90 20,90 L262,90 Q272,90 272,100 L272,146 Q272,152 266,152 L16,152 Q10,152 10,146 Z"/>
    <circle class="o body-fill" cx="28" cy="99" r="5"/><circle class="o body-fill" cx="44" cy="99" r="5"/>
    <rect x="200" y="94.5" width="56" height="8" rx="2" fill="var(--dark)"/>
    ${keyboard(16, 108, 250, 40, 21)}
    <path class="ln cable" stroke-width="2.6" d="M272,128 C296,128 290,156 312,150"/>
    <rect class="o" fill="url(#tube)" x="310" y="66" width="80" height="112" rx="9"/>
    <rect x="316" y="72" width="68" height="10" rx="3" fill="var(--dark)"/>
    <circle class="o shade" cx="350" cy="128" r="32"/>
    <g class="cone"><circle cx="350" cy="128" r="26" fill="url(#cone)" style="stroke:var(--fam);stroke-width:3"/>
      <circle cx="350" cy="128" r="8" style="fill:color-mix(in srgb,var(--fam) 30%,#fff);stroke:var(--fam);stroke-width:2"/></g>`,
  anim: [{ type: "speaker", cone: ".cone", cable: ".cable", center: [350, 128], dir: -90, spread: 0.5 }] },
];
})();
