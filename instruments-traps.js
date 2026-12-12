/* Instruments Lab · lab traps: instruments that push students to the wrong criterion
   (material, keys, cables, shape). Same vocabulary: grey = does not vibrate. */
(() => {
const tube = (d, w = 10) =>
  `<path d="${d}" fill="none" stroke="var(--quiet)" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="#eef2f7" stroke-width="${w - 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
const glow = (x, y, w, h) => `<rect class="glow" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" style="fill:color-mix(in srgb,var(--fam) 13%,transparent)"/>`;
const tint = (k = 30) => `fill:color-mix(in srgb,var(--fam) ${k}%,#fff);stroke:var(--fam);stroke-width:1.6;stroke-linejoin:round`;
function keyboard(x0, y0, w, h, n) {
  const ww = w / n; let s = "";
  for (let i = 0; i < n; i++) s += `<rect x="${(x0 + i * ww).toFixed(1)}" y="${y0}" width="${ww.toFixed(1)}" height="${h}" rx="1.2" fill="#fff" stroke="var(--quiet)" stroke-width="1.1"/>`;
  for (let i = 0; i < n - 1; i++) if ([0, 1, 3, 4, 5].includes(i % 7))
    s += `<rect x="${(x0 + (i + 1) * ww - ww * 0.3).toFixed(1)}" y="${y0}" width="${(ww * 0.6).toFixed(1)}" height="${(h * 0.6).toFixed(1)}" rx="1" fill="var(--dark)"/>`;
  return s;
}
const WIND_TAG = "In this case, the air inside vibrates";
const STR_TAG = "In this case, the strings vibrate";

window.TRAPS = [

{ key: "flute", name: "Flute", family: "wind", path: ["Wind", "woodwind", "bevelled mouthpiece"],
  what: "The air inside the metal tube vibrates.", how: "The air hits a sharp bevelled edge.",
  note: "The flute is made of metal, but the metal does not make the sound. The air vibrates over a sharp edge, not with your lips.",
  es: "Vibra el aire dentro del tubo de metal. El aire choca contra un borde afilado (bisel). Ojo: La flauta es de metal, pero el metal no produce el sonido. El aire vibra sobre un borde afilado, no con tus labios.",
  alt: "When you blow across the hole, the air hits a sharp edge and the air inside the tube vibrates.",
  tag: WIND_TAG, tagAt: [236, 186, "middle"], arrow: [236, 168, 116], labels: [["bevelled mouthpiece", 66, 60]],
  svg: `<ellipse class="ground" cx="205" cy="146" rx="186" ry="6"/>
    <path class="o" fill="url(#tube)" d="M20,98 L388,98 L388,114 L20,114 Z"/>
    <rect class="o shade" x="10" y="96" width="12" height="20" rx="4"/>
    <rect class="o shade" x="116" y="96" width="8" height="20" rx="2.5"/><rect class="o shade" x="298" y="96" width="8" height="20" rx="2.5"/>
    <ellipse class="o shade" cx="64" cy="97" rx="14" ry="4.5"/>
    <ellipse cx="64" cy="97" rx="5" ry="2.2" fill="var(--dark)"/>
    <path class="ln" d="M140,111 L370,111"/>
    <g fill="#eef2f7" stroke="var(--dark)" stroke-width="1.5">${[150, 172, 194, 222, 244, 266, 320, 342, 364].map(x => `<circle cx="${x}" cy="103" r="5.5"/>`).join("")}</g>
    <g class="dk">${[150, 172, 194, 222, 244, 266].map(x => `<circle cx="${x}" cy="103" r="1.8"/>`).join("")}</g>
    ${glow(24, 99, 362, 14)}`,
  anim: [{ type: "air", a: [26, 106], b: [384, 106], amp: 4, lam: 50 }, { type: "jet", from: [20, 84], edge: [68, 95] }] },

{ key: "saxophone", name: "Saxophone", family: "wind", path: ["Wind", "woodwind", "single reed"],
  what: "The air inside the brass body vibrates.", how: "The air makes a single cane reed vibrate.",
  note: "Its body is brass, so many students think it is a brass instrument. It is woodwind because a cane reed makes the sound.",
  es: "Vibra el aire dentro del cuerpo de latón. El aire hace vibrar una caña simple. Ojo: Su cuerpo es de latón, por eso muchos alumnos creen que es de viento metal. Es viento madera porque una caña produce el sonido.",
  alt: "When you blow, one reed vibrates against the mouthpiece and the air inside the metal tube vibrates.",
  tag: WIND_TAG, tagAt: [394, 26, "end"], labels: [["single reed", 66, 52]],
  svg: `<ellipse class="ground" cx="210" cy="198" rx="110" ry="6"/>
    ${tube("M252,184 L252,104", 34)}
    <path class="o" fill="url(#tube)" d="M232,106 C228,96 220,86 208,78 L296,78 C284,86 276,96 272,106 Z"/>
    <ellipse class="o shade" cx="252" cy="78" rx="44" ry="7"/>
    ${tube("M174,168 C178,206 252,206 252,176", 28)}
    ${tube("M156,52 L176,170", 22)}
    ${tube("M116,28 C138,30 150,36 156,54", 8)}
    <path class="o" fill="var(--dark)" d="M92,14 L118,22 L117,32 L92,20 Z"/>
    <rect class="o shade" x="106" y="16" width="7" height="16" rx="2" transform="rotate(20 109 24)"/>
    <path class="reed" style="${tint(35)}" d="M93,21 L116,32.5 L115,35.5 L92,24 Z"/>
    <g fill="#eef2f7" stroke="var(--dark)" stroke-width="1.5">${[[160, 74], [163, 92], [166, 110], [169, 128], [172, 146], [242, 150], [242, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
    <path class="ln" d="M150,80 L162,150"/>
    ${glow(150, 54, 20, 118)}`,
  anim: [{ type: "air", a: [160, 58], b: [178, 166], amp: 5, lam: 46 },
         { type: "air", a: [252, 182], b: [252, 92], amp: 6, lam: 46 },
         { type: "osc", sel: ".reed", pivot: [116, 34], deg: 4, hz: 14 }] },

{ key: "eguitar", name: "Electric guitar", family: "strings", path: ["Strings", "plucked"],
  what: "Steel strings vibrate near the pickups.", how: "Fingers or a pick pluck the strings. Pickups send the signal to an amplifier.",
  note: "It has cables and a speaker, but real steel strings vibrate first. The amplifier only makes the sound louder.",
  es: "Vibran cuerdas de acero junto a las pastillas. Los dedos o una púa pulsan las cuerdas; las pastillas envían la señal al amplificador. Ojo: Tiene cables y altavoz, pero primero vibran cuerdas de acero reales. El amplificador solo hace el sonido más fuerte.",
  alt: "The pick plucks the strings and the strings vibrate. A cable takes the sound to an amplifier that makes it louder.",
  tag: STR_TAG, tagAt: [14, 204, "start"], labels: [["amplifier", 353, 106], ["pickups", 84, 40]],
  svg: `<ellipse class="ground" cx="200" cy="192" rx="190" ry="5"/>
    <path class="o" fill="url(#wood)" d="M14,86 C14,58 30,46 52,50 C66,52 72,62 86,60 C100,58 104,46 120,48 C134,50 138,66 132,74 L140,80 L140,92 L132,98 C140,110 132,128 112,126 C96,124 92,114 78,114 C64,114 54,128 36,124 C20,120 14,106 14,86 Z"/>
    <path class="dk" d="M134,78.5 L300,79 L300,93 L134,93.5 Z"/>
    <g stroke="#9aa6b8" stroke-width="1.2">${[150, 164, 177, 189, 200, 210, 220, 229, 238, 246, 254, 262, 269, 276, 283, 290].map(x => `<path d="M${x},79 L${x},93"/>`).join("")}</g>
    <path class="o body-fill" d="M300,78 L334,70 Q340,70 340,76 L340,92 Q340,98 334,98 L300,94 Z"/>
    <g class="dk">${[310, 320, 330].map(x => `<rect x="${x - 2}" y="66" width="5" height="7" rx="2"/>`).join("")}</g>
    <g class="dk"><rect x="40" y="76" width="9" height="22" rx="2"/><rect x="64" y="75" width="11" height="24" rx="3"/><rect x="94" y="75" width="11" height="24" rx="3"/></g>
    <g class="o body-fill"><circle cx="56" cy="112" r="5"/><circle cx="72" cy="117" r="5"/></g>
    <circle cx="106" cy="120" r="3.5" fill="var(--dark)"/>
    <path class="ln cable" stroke-width="2.6" d="M106,122 C126,176 240,188 316,162"/>
    <rect class="o" fill="url(#tube)" x="316" y="114" width="74" height="74" rx="8"/>
    <rect x="322" y="119" width="62" height="7" rx="2.5" fill="var(--dark)"/>
    <circle class="o shade" cx="353" cy="158" r="25"/>
    <g class="cone"><circle cx="353" cy="158" r="20" fill="url(#cone)" stroke="var(--quiet)" stroke-width="2.5"/><circle cx="353" cy="158" r="6" fill="var(--fill-2)" stroke="var(--quiet)" stroke-width="1.6"/></g>`,
  top: `<path class="pick" d="M-6,-6 L7,0 L-6,6 Z" fill="var(--ink)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round" opacity="0"/>`,
  anim: [{ type: "strings", list: [0, 1, 2, 3, 4, 5].map(i => [45, 80.5 + i * 2.4, 300, 80.5 + i * 2.4]), mode: "strum", amp: 2.2, T: 1.6, sw: 1.4,
           plucker: { sel: ".pick", path: [[86, 72], [86, 100]] } },
         { type: "speaker", cone: ".cone", cable: ".cable", center: [353, 158], r0: 28, spread: 0.5, dir: -90 }] },

{ key: "piano", name: "Piano", family: "strings", path: ["Strings", "struck"],
  what: "Tight steel strings vibrate inside.", how: "Keys move felt hammers that strike the strings.",
  note: "Keys are only the interface, not what vibrates. The sound comes from strings struck by hammers.",
  es: "Vibran cuerdas de acero tensas en su interior. Las teclas mueven macillos de fieltro que golpean las cuerdas. Ojo: Las teclas solo sirven para tocar, no son lo que vibra. El sonido viene de cuerdas golpeadas por macillos.",
  alt: "A grand piano and a magnifying glass inside it: the key moves a hammer, the hammer strikes the string and the string vibrates.",
  tag: STR_TAG, tagAt: [14, 206, "start"], labels: [["inside", 300, 10], ["string", 300, 64], ["hammer", 262, 128, "end"], ["key", 236, 182]],
  svg: `<ellipse class="ground" cx="110" cy="182" rx="104" ry="5"/>
    <g class="o" fill="url(#shell)"><path d="M30,118 L36,178 L42,178 L46,118 Z"/><path d="M178,118 L182,178 L188,178 L194,118 Z"/></g>
    <path class="ln" stroke-width="2.6" d="M96,118 L94,166 M106,118 L108,166"/><rect class="dk" x="88" y="164" width="26" height="5" rx="2"/>
    <path class="o" fill="url(#wood)" d="M28,90 L186,40 L190,46 L34,96 Z"/>
    <path class="ln" stroke-width="2.6" d="M150,92 L164,54"/>
    <path class="o" fill="url(#tube)" d="M20,92 L192,92 C202,92 208,96 208,104 L208,118 L20,118 Z"/>
    <path class="o shade" d="M40,92 L58,76 L64,78 L48,92 Z"/>
    <rect class="o shade" x="6" y="96" width="30" height="12" rx="2"/>
    <rect x="8" y="98" width="26" height="5" rx="1" fill="#fff" stroke="var(--quiet)" stroke-width="1"/>
    <g class="dk"><rect x="13" y="98" width="3" height="3"/><rect x="20" y="98" width="3" height="3"/><rect x="27" y="98" width="3" height="3"/></g>
    <circle cx="96" cy="104" r="11" fill="none" stroke="var(--fam)" stroke-width="2"/>
    <g stroke="var(--fam)" stroke-width="1.4" stroke-dasharray="4 4" fill="none"><path d="M100,93.5 L280,20"/><path d="M100,114.5 L280,188"/></g>
    <circle cx="300" cy="104" r="86" fill="#fff" stroke="var(--fam)" stroke-width="2.4"/>
    <circle cx="300" cy="104" r="86" fill="color-mix(in srgb,var(--fam) 5%,transparent)"/>
    <g class="dk"><circle cx="228" cy="76" r="3"/><circle cx="372" cy="76" r="3"/></g>
    <path class="o shade" d="M284,164 L296,164 L290,154 Z"/>
    <rect class="o shade" x="312" y="138" width="7" height="18" rx="2"/>
    <path class="o shade" d="M340,128 L352,128 L352,142 L340,142 Z"/>`,
  top: `<g class="key"><rect x="222" y="150" width="104" height="8" rx="2.5" fill="#fff" stroke="var(--quiet)" stroke-width="2"/><rect x="222" y="150" width="20" height="8" rx="2.5" fill="var(--fill-2)" stroke="var(--quiet)" stroke-width="2"/></g>
    <g class="hammer"><path d="M346,134 L300,90" stroke="var(--dark)" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="288" y="78" width="20" height="13" rx="6" fill="#f4f7fb" stroke="var(--ink)" stroke-width="2.4" transform="rotate(-44 298 84)"/></g>`,
  anim: [{ type: "strings", list: [[231, 76, 369, 76]], mode: "hit", amp: 5, T: 1.4, decay: 2.2, sw: 2.4 },
         { type: "hitter", sel: ".hammer", pivot: [346, 134], deg: 20, T: 1.4, dir: -1 },
         { type: "hitter", sel: ".key", pivot: [290, 154], deg: 5, T: 1.4 }] },

{ key: "cajon", name: "Cajón", family: "perc", path: ["Percussion", "idiophone"],
  what: "The wooden front panel vibrates: the instrument's own body.", how: "Hands strike the wooden front.",
  note: "It plays drum rhythms in pop and flamenco, so it looks like a drum. But it has no stretched skin: only the wood vibrates.",
  es: "Vibra el panel frontal de madera: el propio cuerpo del instrumento. Las manos golpean la madera frontal. Ojo: Toca ritmos de batería en el pop y el flamenco, así que parece un tambor. Pero no tiene piel tensa: solo vibra la madera.",
  alt: "A wooden box. The hand hits the front and the wooden box itself vibrates.",
  tag: "In this case, the wooden box vibrates", tagAt: [210, 206, "middle"],
  svg: `<ellipse class="ground" cx="206" cy="190" rx="110" ry="6"/>
    <g class="box">
      <path d="M190,30 L290,40 L290,186 L190,180 Z" style="${tint(8)};stroke-width:2.4"/>
      <path d="M110,44 L190,30 L290,40 L210,54 Z" style="${tint(14)};stroke-width:2.4"/>
      <path d="M110,44 L210,54 L210,190 L110,184 Z" style="${tint(20)};stroke-width:2.4"/>
      <g fill="var(--fam)" opacity=".6"><circle cx="118" cy="52" r="2"/><circle cx="202" cy="62" r="2"/><circle cx="118" cy="176" r="2"/><circle cx="202" cy="182" r="2"/></g>
    </g>`,
  top: `<g class="hand"><path d="M8,170 L104,118" stroke="var(--fill-2)" stroke-width="20" stroke-linecap="round"/><path d="M8,170 L104,118" stroke="none"/>
      <path d="M88,104 C100,96 118,100 122,112 C126,124 116,138 102,138 C92,138 84,128 84,118 Z" fill="#f4f7fb" stroke="var(--ink)" stroke-width="2.4"/></g>`,
  anim: [{ type: "body", sel: ".box", kind: "bendx", cx: 200, cy: 112, amp: 0.022, hz: 12, decay: 3, marks: [[298, 112, 0], [200, 24, -90]] },
         { type: "hitter", sel: ".hand", pivot: [8, 170], deg: 20, dir: -1 }] },

{ key: "cymbals", name: "Cymbal", family: "perc", path: ["Percussion", "idiophone"],
  what: "The whole metal plate vibrates.", how: "A stick strikes the plate, or two plates clash.",
  note: "It is part of a drum kit, but it has no membrane. The whole metal plate vibrates when you hit it.",
  es: "Vibra todo el plato de metal. Una baqueta golpea el plato, o chocan dos platos. Ojo: Forma parte de la batería, pero no tiene membrana. Todo el plato de metal vibra al golpearlo.",
  alt: "A metal plate on a stand. The stick hits the edge and the whole plate vibrates.",
  tag: "In this case, the metal plate vibrates", tagAt: [200, 206, "middle"],
  svg: `<ellipse class="ground" cx="200" cy="190" rx="100" ry="5"/>
    <g class="ln" stroke-width="3.4"><path d="M200,70 L200,176"/><path d="M200,160 L150,188"/><path d="M200,160 L250,188"/><path d="M200,160 L200,190"/></g>
    <rect class="o shade" x="195" y="110" width="10" height="10" rx="2"/>
    <g class="cym"><ellipse cx="200" cy="70" rx="112" ry="15" transform="rotate(-5 200 70)" style="${tint(18)};stroke-width:2.6"/>
      <ellipse cx="200" cy="67" rx="26" ry="8" transform="rotate(-5 200 67)" style="${tint(30)};stroke-width:2"/>
      <ellipse cx="200" cy="70" rx="80" ry="10" transform="rotate(-5 200 70)" fill="none" style="stroke:var(--fam)" stroke-width="1" opacity=".5"/></g>`,
  top: `<g class="stick"><path d="M308,58 L382,110 L378,115 L305,62 Z" fill="var(--ink)"/><ellipse cx="305" cy="59" rx="5" ry="4" fill="var(--ink)"/></g>`,
  anim: [{ type: "body", sel: ".cym", kind: "rot", cx: 200, cy: 70, amp: 2.4, hz: 6, decay: 1.4, T: 1.6, marks: [[318, 58, -10], [84, 82, 190]] },
         { type: "hitter", sel: ".stick", pivot: [380, 112], deg: 22, T: 1.6 }] },
];
})();
