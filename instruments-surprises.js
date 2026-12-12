/* Instruments Lab · surprise instruments (not in the theory): the criterion must work on them too.
   Same vocabulary: grey = does not vibrate, family colour = what vibrates. */
(() => {
const PI = Math.PI;
const tube = (d, w = 10) =>
  `<path d="${d}" fill="none" stroke="var(--quiet)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#eef2f7" stroke-width="${w - 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
const glow = (x, y, w, h) => `<rect class="glow" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill:color-mix(in srgb,var(--fam) 13%,transparent)"/>`;
const tint = (k = 30) => `fill:color-mix(in srgb,var(--fam) ${k}%,#fff);stroke:var(--fam);stroke-width:1.6;stroke-linejoin:round`;
const hand = (x, y, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot})" d="M-12,-4 C-10,-14 4,-17 12,-9 C18,-3 16,10 6,14 C-4,17 -14,8 -12,-4 Z" fill="#f4f7fb" stroke="var(--ink)" stroke-width="2.4"/>`;
const STR_TAG = "In this case, the strings vibrate";
const DYK = "Did you know?";

/* hammered dulcimer: strings between the slanted sides */
const dulcY = [52, 64, 76, 88, 100, 112, 124, 136, 148, 160];
const leftX = y => 90 - (y - 40) * 70 / 136 + 8, rightX = y => 310 + (y - 40) * 70 / 136 - 8;

/* djembe ropes */
const ropeTop = [...Array(9).keys()].map(i => 136 + i * 16), ropeBot = [...Array(9).keys()].map(i => 174 + i * 6.5);
let rope = "M" + ropeTop[0] + ",54";
for (let i = 0; i < 9; i++) rope += ` L${ropeBot[i]},102` + (i < 8 ? ` L${ropeTop[i + 1]},54` : "");

/* kalimba tines */
const tineL = [52, 60, 68, 76, 84, 76, 68, 60, 52];
const tines = tineL.map((L, i) => { const x = 136 + i * 16;
  return `<g class="${i === 3 ? "tine-hit" : ""}"><rect x="${x - 3.5}" y="56" width="7" height="${L + 4}" rx="3.5" style="${tint(i === 3 ? 30 : 14)}"/></g>`; }).join("");

window.SURPRISES = [

{ key: "dulzaina", name: "Dulzaina", family: "wind", path: ["Wind", "woodwind", "double reed"],
  what: "The air inside the wooden tube vibrates.", how: "The air makes two cane blades beat together.",
  noteTitle: DYK, note: "It comes from medieval Spain. It is traditional in Aragón and in many Spanish street festivals.", why: "It is a wooden tube with holes like a recorder, but it uses a double reed: two cane blades vibrate together at the top.", whyEs: "Es un tubo de madera con agujeros como una flauta, pero usa caña doble: dos láminas de caña vibran juntas arriba.",
  es: "Vibra el aire dentro del tubo de madera. El aire hace chocar dos láminas de caña. ¿Sabías que…? Viene de la España medieval. Es tradicional en Aragón y en muchas fiestas populares de España.",
  alt: "A short wooden instrument from Aragón. Two reeds vibrate against each other and the air inside the tube vibrates.",
  tag: "In this case, the air inside vibrates", tagAt: [236, 192, "middle"], arrow: [236, 174, 126], labels: [["double reed", 20, 88, "start"]],
  svg: `<ellipse class="ground" cx="205" cy="158" rx="180" ry="6"/>
    <path class="reed-a" style="${tint(35)}" d="M8,104.6 L30,101.5 L30,106.6 L8,107 Z"/>
    <path class="reed-b" style="${tint(35)}" d="M8,109 L30,109.4 L30,114.5 L8,111.4 Z"/>
    ${tube("M30,108 L72,108", 7)}
    <path class="o" fill="url(#wood)" d="M70,100 L300,92 L300,123 L70,115 Z"/>
    <path class="o" fill="url(#wood)" d="M300,92 C330,90 350,80 372,70 L372,145 C350,135 330,125 300,123 Z"/>
    <ellipse class="o shade" cx="372" cy="107.5" rx="5" ry="37.5"/>
    <rect class="o shade" x="66" y="98" width="8" height="19" rx="2.5"/><rect class="o shade" x="296" y="90" width="8" height="35" rx="2.5"/>
    <g class="dk">${[110, 132, 154, 180, 202, 224, 254].map(x => `<ellipse cx="${x}" cy="107.5" rx="4" ry="3"/>`).join("")}</g>
    ${glow(74, 100, 294, 15)}`,
  anim: [{ type: "air", a: [74, 107.5], b: [368, 107.5], amp: 5, lam: 50 },
         { type: "osc", sel: ".reed-a", pivot: [30, 104], deg: 4, hz: 16 },
         { type: "osc", sel: ".reed-b", pivot: [30, 112], deg: 4, hz: 16, phase: PI }] },

{ key: "zanfona", name: "Hurdy-gurdy (zanfona)", family: "strings", path: ["Strings", "bowed"],
  what: "The strings vibrate.", how: "A wooden wheel rubs the strings like a bow. We turn it with a handle.",
  noteTitle: DYK, note: "It began in medieval Europe. In Spain we call it zanfona or zanfoña.", why: "It has keys, so it looks like a piano. The keys only change the notes: a wheel rubs the strings all the time, like a bow.", whyEs: "Tiene teclas, así que parece un piano. Las teclas solo cambian las notas: una rueda frota las cuerdas sin parar, como un arco.",
  es: "Vibran las cuerdas. Una rueda de madera frota las cuerdas como un arco; la giramos con una manivela. ¿Sabías que…? Surgió en la Europa medieval. En España se llama zanfona o zanfoña.",
  alt: "A wooden box with a wheel inside. We turn the handle, the wheel rubs the strings and the strings vibrate.",
  tag: STR_TAG, tagAt: [394, 196, "end"], arrow: [262, 178, 128], labels: [["handle", 26, 64], ["wheel", 92, 66]],
  svg: `<ellipse class="ground" cx="210" cy="174" rx="186" ry="6"/>
    <path class="o" fill="url(#wood)" d="M40,110 C40,78 64,62 96,62 C130,62 150,72 176,78 C204,84 226,92 230,110 C226,128 204,136 176,142 C150,148 130,158 96,158 C64,158 40,142 40,110 Z"/>
    <path class="o" fill="url(#tube)" d="M330,96 L366,92 Q374,92 374,100 L374,120 Q374,128 366,128 L330,124 Z"/>
    <g class="dk"><rect x="340" y="86" width="5" height="8" rx="2"/><rect x="356" y="85" width="5" height="8" rx="2"/><rect x="340" y="126" width="5" height="8" rx="2"/><rect x="356" y="127" width="5" height="8" rx="2"/></g>
    <circle class="o body-fill" cx="384" cy="110" r="9"/>
    <rect class="o" fill="url(#tube)" x="120" y="92" width="212" height="36" rx="4"/>
    <g class="dk">${[...Array(16).keys()].map(i => `<rect x="${128 + i * 12.5}" y="128" width="7" height="8" rx="1.5"/>`).join("")}</g>
    <g fill="var(--fill-2)" stroke="var(--quiet)" stroke-width="1">${[...Array(10).keys()].map(i => `<rect x="${134 + i * 19}" y="85" width="6" height="7" rx="1.5"/>`).join("")}</g>
    <rect x="84" y="74" width="14" height="72" rx="6" fill="var(--fill-2)" stroke="var(--quiet)" stroke-width="2"/>
    <path class="wheel" d="M91,78 L91,142" stroke="var(--dark)" stroke-width="6" stroke-dasharray="5 5" stroke-linecap="butt"/>
    <rect class="dk" x="48" y="98" width="10" height="24" rx="3"/>
    <g class="ln" stroke-width="1.3">${[102, 106.5, 113.5, 118].map(y => `<path d="M58,${y} L91,${y}"/>`).join("")}</g>`,
  top: `<g class="crank"><path d="M34,110 L34,82" stroke="var(--dark)" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="80" r="5.5" fill="var(--ink)"/><circle cx="34" cy="110" r="4" fill="var(--dark)"/></g>`,
  anim: [{ type: "strings", list: [102, 106.5, 113.5, 118].map(y => [91, y, 330, y]), mode: "bow", amp: 2.4, hz: 4.6, sw: 1.5 },
         { type: "spin", sel: ".crank", pivot: [34, 110], hz: 0.8 },
         { type: "spin", sel: ".wheel", dash: 10, hz: 2 }] },

{ key: "sitar", name: "Sitar", family: "strings", path: ["Strings", "plucked"],
  what: "The metal strings vibrate.", how: "A wire pick on the finger plucks the strings.",
  noteTitle: DYK, note: "It is very important in the classical music of North India. It has extra strings that vibrate on their own.", why: "It has a long neck and a shimmering sound, but nobody bows it: the player plucks the strings with a wire pick.", whyEs: "Tiene un mástil largo y un sonido brillante, pero no se frota: el músico pulsa las cuerdas con una púa de alambre.",
  es: "Vibran las cuerdas de metal. Una púa de alambre en el dedo pulsa las cuerdas. ¿Sabías que…? Es muy importante en la música clásica del norte de la India. Tiene cuerdas extra que vibran solas.",
  alt: "A long instrument from India with a round body. The pick plucks the strings and the strings vibrate.",
  tag: STR_TAG, tagAt: [394, 196, "end"], arrow: [262, 178, 124],
  svg: `<ellipse class="ground" cx="200" cy="176" rx="190" ry="6"/>
    <circle class="o shade" cx="332" cy="144" r="20"/>
    <path class="o" fill="url(#tube)" d="M118,96 L372,98 L372,121 L118,123 Z"/>
    <circle class="o" fill="url(#wood)" cx="76" cy="110" r="58"/>
    <circle cx="76" cy="110" r="46" fill="none" stroke="#c3ccd9" stroke-width="1.6"/>
    <g fill="none" stroke="#9aa6b8" stroke-width="2" stroke-linecap="round">${[...Array(15).keys()].map(i => { const x = 146 + i * 14; return `<path d="M${x},99 Q${x + 4},110 ${x},121"/>`; }).join("")}</g>
    <g class="dk">${[...Array(7).keys()].map(i => `<rect x="${200 + i * 22}" y="90" width="5" height="8" rx="2"/>`).join("")}
      <rect x="350" y="88" width="6" height="10" rx="2"/><rect x="364" y="88" width="6" height="10" rx="2"/><rect x="350" y="121" width="6" height="10" rx="2"/><rect x="364" y="121" width="6" height="10" rx="2"/></g>
    <rect class="dk" x="58" y="98" width="12" height="26" rx="3"/>`,
  top: `<path class="pick" d="M-6,-6 L7,0 L-6,6 Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" opacity="0"/>`,
  anim: [{ type: "strings", list: [103.5, 106.5, 109.5, 112.5, 115.5].map(y => [64, y, 362, y]), mode: "strum", amp: 2.6, T: 1.7,
           plucker: { sel: ".pick", path: [[112, 96], [112, 124]] } }] },

{ key: "salterio", name: "Hammered dulcimer (salterio)", family: "strings", path: ["Strings", "struck"],
  what: "The metal strings vibrate.", how: "Two small wooden hammers strike the strings.",
  noteTitle: DYK, note: "Many cultures play it: it is the cimbalom in Hungary, the santur in Iran and the yangqin in China.", why: "You hold two beaters like a xylophone player, so it looks like percussion. But the beaters hit stretched strings, not wooden bars.", whyEs: "Se sujetan dos baquetas como en el xilófono, así que parece percusión. Pero golpean cuerdas tensas, no láminas de madera.",
  es: "Vibran las cuerdas de metal. Dos macillos de madera golpean las cuerdas. ¿Sabías que…? Se toca en muchas culturas: es el cimbalom en Hungría, el santur en Irán y el yangqin en China.",
  alt: "A flat wooden box with many strings. The small hammer strikes two strings and they vibrate.",
  tag: STR_TAG, tagAt: [200, 204, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="186" rx="186" ry="5"/>
    <path class="o" fill="url(#wood)" d="M90,40 L310,40 L380,176 L20,176 Z"/>
    <g fill="none" stroke="#c3ccd9" stroke-width="3"><circle cx="128" cy="140" r="11"/><circle cx="272" cy="140" r="11"/></g>
    <g class="ln" stroke-width="1.2">${dulcY.filter(y => y !== 100).map(y => `<path d="M${leftX(y).toFixed(1)},${y - 1.5} L${rightX(y).toFixed(1)},${y - 1.5}"/><path d="M${leftX(y).toFixed(1)},${y + 1.5} L${rightX(y).toFixed(1)},${y + 1.5}"/>`).join("")}
      <path d="M${leftX(100).toFixed(1)},98.5 L150,98.5"/><path d="M${leftX(100).toFixed(1)},101.5 L150,101.5"/></g>
    <g stroke="var(--dark)" stroke-width="5" stroke-linecap="round"><path d="M154,46 L146,172"/><path d="M256,46 L264,172"/></g>`,
  top: `<g class="hammer"><path d="M206,96 L340,22" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="202" cy="98" rx="7" ry="4.5" fill="var(--ink)" transform="rotate(-29 202 98)"/></g>`,
  anim: [{ type: "strings", list: [[150, 98.5, rightX(100), 98.5], [150, 101.5, rightX(100), 101.5]], mode: "hit", amp: 3, T: 1.25, decay: 2.4, sw: 1.5 },
         { type: "hitter", sel: ".hammer", pivot: [340, 22], deg: 22, T: 1.25 }] },

{ key: "kalimba", name: "Kalimba", family: "perc", path: ["Percussion", "idiophone"],
  what: "The metal tines vibrate: part of the instrument's own body.", how: "Thumbs push and release the metal tines.",
  noteTitle: DYK, note: "It comes from the old African tradition of the mbira.", why: "People call it a “thumb piano” and you pluck it with your thumbs. But it has metal tines, not strings, so it is an idiophone.", whyEs: "La llaman «piano de pulgar» y se pulsa con los pulgares. Pero tiene láminas de metal, no cuerdas, así que es un idiófono.",
  es: "Vibran las láminas de metal: parte del propio cuerpo del instrumento. Los pulgares presionan y sueltan las láminas. ¿Sabías que…? Procede de la antigua tradición africana de la mbira.",
  alt: "A small wooden box with metal tines. The thumb plucks a tine and the tine vibrates.",
  tag: "In this case, the metal tines vibrate", tagAt: [200, 206, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="190" rx="110" ry="5"/>
    <rect class="o" fill="url(#wood)" x="110" y="34" width="180" height="152" rx="20"/>
    <circle cx="200" cy="166" r="11" fill="var(--dark)"/>
    <rect class="dk" x="124" y="48" width="152" height="8" rx="3"/>
    ${tines}
    <rect class="o shade" x="124" y="62" width="152" height="7" rx="3"/>`,
  top: `<g class="thumb">${hand(186, 148, 160)}</g>`,
  anim: [{ type: "osc", sel: ".tine-hit", pivot: [184, 66], deg: 3, hz: 16, T: 1.25, decay: 2.6 },
         { type: "hitter", sel: ".thumb", pivot: [340, 200], deg: 12, T: 1.25 }] },

{ key: "djembe", name: "Djembe", family: "perc", path: ["Percussion", "membranophone"],
  what: "A stretched goat skin vibrates.", how: "Bare hands strike the centre or the edge of the skin.",
  noteTitle: DYK, note: "It comes from the Mandé people of West Africa.", why: "The body is made of wood, so you may think the wood makes the sound. The wood only makes it louder: the stretched skin vibrates first.", whyEs: "El cuerpo es de madera y puede parecer que vibra la madera. La madera solo lo hace sonar más fuerte: primero vibra la piel tensa.",
  es: "Vibra una piel de cabra tensa. Las manos golpean el centro o el borde de la piel. ¿Sabías que…? Procede del pueblo mandé, del oeste de África.",
  alt: "A drum shaped like a cup, with ropes. The hand hits the membrane and the membrane vibrates.",
  tag: "In this case, the membrane vibrates", tagAt: [200, 206, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="190" rx="70" ry="5"/>
    <path class="o" fill="url(#wood)" d="M128,46 C132,84 168,104 182,118 C180,140 168,170 156,186 L244,186 C232,170 220,140 218,118 C232,104 268,84 272,46 Z"/>
    <path d="${rope}" fill="none" stroke="var(--quiet)" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="200" cy="103" rx="28" ry="5" fill="none" stroke="var(--dark)" stroke-width="3"/>
    <path class="o shade" d="M126,44 L126,52 A74,15 0 0 0 274,52 L274,44 A74,15 0 0 1 126,44 Z"/>
    <g class="mem"><ellipse cx="200" cy="44" rx="72" ry="14" style="fill:color-mix(in srgb,var(--fam) 12%,#fff);stroke:var(--fam);stroke-width:3"/></g>`,
  top: `<g class="hand"><path d="M30,20 L166,36" stroke="var(--fill-2)" stroke-width="16" stroke-linecap="round"/>${hand(178, 38, 10)}</g>`,
  anim: [{ type: "membrane", sel: ".mem", cx: 200, cy: 44, rx: 72, ry: 14 },
         { type: "hitter", sel: ".hand", pivot: [30, 20], deg: 18, dir: -1 }] },

{ key: "theremin", name: "Theremin", family: "elec", path: ["Electrophones"],
  what: "The loudspeaker vibrates.", how: "Hands move near two antennas, without touching them. A circuit makes the sound.",
  noteTitle: DYK, note: "Léon Theremin, a Russian scientist, invented it in 1920. Films use its sound for mysterious scenes.", why: "You move your hands in the air, so it looks like you move air. In fact, your hands change the electricity in the circuit.", whyEs: "Mueves las manos en el aire y parece que mueves el aire. En realidad, tus manos cambian la electricidad del circuito.",
  es: "Vibra el altavoz. Las manos se mueven cerca de dos antenas, sin tocarlas; un circuito genera el sonido. ¿Sabías que…? Lo inventó el científico ruso Léon Theremin en 1920. El cine usa su sonido en escenas misteriosas.",
  alt: "A box with two antennas. The hands move near them without touching, and the loudspeaker vibrates.",
  tag: "In this case, the loudspeaker vibrates", tagAt: [200, 206, "middle"], labels: [["antenna", 226, 12]],
  svg: `<ellipse class="ground" cx="200" cy="192" rx="190" ry="5"/>
    <g class="ln" stroke-width="3.4"><path d="M165,146 L135,190"/><path d="M165,146 L195,190"/><path d="M165,146 L165,190"/></g>
    <path d="M226,112 L226,20" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round"/>
    <path d="M92,122 L70,122 A16,10 0 1 0 70,142 L92,142" fill="none" stroke="var(--quiet)" stroke-width="4" stroke-linecap="round"/>
    <rect class="o" fill="url(#tube)" x="90" y="110" width="150" height="36" rx="6"/>
    <g class="o body-fill"><circle cx="112" cy="128" r="5"/><circle cx="128" cy="128" r="5"/></g>
    <path class="ln cable" stroke-width="2.6" d="M240,136 C270,136 270,160 300,160"/>
    <rect class="o" fill="url(#tube)" x="300" y="104" width="80" height="82" rx="8"/>
    <circle class="o shade" cx="340" cy="145" r="28"/>
    <g class="cone"><circle cx="340" cy="145" r="22" fill="url(#cone)" style="stroke:var(--fam);stroke-width:3"/><circle cx="340" cy="145" r="7" style="fill:color-mix(in srgb,var(--fam) 30%,#fff);stroke:var(--fam);stroke-width:2"/></g>`,
  top: `<g class="hand-r"><path d="M262,60 L360,20" stroke="var(--fill-2)" stroke-width="16" stroke-linecap="round"/>${hand(260, 60, 200)}</g><g class="hand-l"><path d="M66,100 L8,70" stroke="var(--fill-2)" stroke-width="16" stroke-linecap="round"/>${hand(68, 100, -30)}</g>`,
  anim: [{ type: "shift", sel: ".hand-r", axis: [1, 0], px: 10, hz: 0.7 },
         { type: "shift", sel: ".hand-l", axis: [0, 1], px: 6, hz: 0.5 },
         { type: "speaker", cone: ".cone", cable: ".cable", center: [340, 145], r0: 30, dir: -90, spread: 0.5 }] },
];
})();
