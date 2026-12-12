/* Instruments Lab · app: home, theory, lab (two-step prediction + feedback), results, glossary */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };

/* ---------- vocabulary (EN with ES support) ---------- */
const FAM = {
  wind:    { en: "Wind",          es: "Viento",      c: "var(--wind)" },
  strings: { en: "Strings",       es: "Cuerda",      c: "var(--strings)" },
  perc:    { en: "Percussion",    es: "Percusión",   c: "var(--perc)" },
  elec:    { en: "Electrophones", es: "Electrófonos", c: "var(--elec)" },
};
const SUB = {
  "bevelled mouthpiece": { en: "Woodwind: bevelled mouthpiece", es: "Viento madera de bisel", how: "The air hits a sharp edge.", hes: "El aire choca contra un borde afilado." },
  "single reed":   { en: "Woodwind: single reed", es: "Viento madera de caña simple", how: "The air makes one cane reed vibrate.", hes: "El aire hace vibrar una caña." },
  "double reed":   { en: "Woodwind: double reed", es: "Viento madera de caña doble", how: "The air makes two cane blades beat together.", hes: "El aire hace chocar dos láminas de caña." },
  "lips":          { en: "Brass", es: "Viento metal", how: "The player's lips vibrate in a mouthpiece.", hes: "Los labios del músico vibran en una boquilla." },
  "bowed":         { en: "Bowed strings", es: "Cuerda frotada", how: "A bow or a wheel rubs the strings.", hes: "Un arco o una rueda frota las cuerdas." },
  "plucked":       { en: "Plucked strings", es: "Cuerda pulsada", how: "Fingers or a pick pull and release the strings.", hes: "Los dedos o una púa tiran de las cuerdas y las sueltan." },
  "struck":        { en: "Struck strings", es: "Cuerda percutida", how: "A hammer hits the strings.", hes: "Un macillo golpea las cuerdas." },
  "idiophone":     { en: "Idiophones", es: "Idiófonos", how: "The solid body of the instrument vibrates.", hes: "Vibra el propio cuerpo sólido del instrumento." },
  "membranophone": { en: "Membranophones", es: "Membranófonos", how: "A stretched skin or membrane vibrates.", hes: "Vibra una piel o membrana tensa." },
};
const subOf = d => d.family === "wind" ? (d.path[1] === "brass" ? "lips" : d.path[2]) : d.family === "elec" ? null : d.path[1];

const STEP1 = [
  { k: "wind",    en: "The air inside a tube",                   es: "El aire de dentro de un tubo" },
  { k: "strings", en: "A string",                                es: "Una cuerda" },
  { k: "perc",    en: "The instrument's own body or a membrane", es: "El propio cuerpo del instrumento o una membrana" },
  { k: "elec",    en: "An electronic circuit and a loudspeaker",  es: "Un circuito electrónico y un altavoz" },
];
const STEP2 = {
  wind: ["bevelled mouthpiece", "single reed", "double reed", "lips"],
  strings: ["bowed", "plucked", "struck"],
  perc: ["idiophone", "membranophone"],
};

/* ---------- ES support toggle ---------- */
const langBtn = $("#lang");
const setES = on => { document.body.classList.toggle("es-on", on); langBtn.setAttribute("aria-pressed", on); try { localStorage.setItem("ilab-es", on ? "1" : "0"); } catch (e) {} };
langBtn.addEventListener("click", () => setES(langBtn.getAttribute("aria-pressed") !== "true"));
try { setES(localStorage.getItem("ilab-es") === "1"); } catch (e) {}

/* ---------- theory ---------- */
const FAM_TEXT = {
  wind: ["The air inside a tube vibrates. How do we make the air vibrate?", "Vibra el aire dentro de un tubo. ¿Cómo lo ponemos a vibrar?"],
  strings: ["Stretched strings vibrate. How do we make them vibrate?", "Vibran cuerdas tensas. ¿Cómo las ponemos a vibrar?"],
  perc: ["The instrument's own body or a membrane vibrates.", "Vibra el propio cuerpo del instrumento o una membrana."],
  elec: ["Electronic circuits and a speaker make the sound: the speaker vibrates.", "Unos circuitos electrónicos y un altavoz crean el sonido: vibra el altavoz."],
};
const SUB_ORDER = { wind: STEP2.wind, strings: STEP2.strings, perc: STEP2.perc, elec: [null] };
let theoryBuilt = false;
function buildTheory() {
  if (theoryBuilt) return; theoryBuilt = true;
  const root = $("#theory-body");
  for (const f of Object.keys(FAM)) {
    const sec = h(`<section class="fam" style="--c:${FAM[f].c}" aria-labelledby="fam-${f}">
      <h2 id="fam-${f}">${FAM[f].en}</h2><p>${FAM_TEXT[f][0]}</p><p class="es-line">${FAM[f].es}. ${FAM_TEXT[f][1]}</p></section>`);
    root.appendChild(sec);
    for (const s of SUB_ORDER[f]) {
      const defs = THEORY.filter(d => d.family === f && subOf(d) === s);
      const box = h(`<div class="sub">${s ? `<h3>${SUB[s].en}</h3><p>${SUB[s].how}</p><p class="es-line">${SUB[s].es}. ${SUB[s].hes}</p>` : ""}<div class="grid"></div></div>`);
      sec.appendChild(box);
      if (defs.length) InstrumentsLab.mount($(".grid", box), defs, { heading: "h4" });
      else $(".grid", box).replaceWith(h(`<p class="textonly">You will find an example of this group in the lab. <span class="es-line">Encontrarás un ejemplo de este grupo en el laboratorio.</span></p>`));
    }
  }
}

/* ---------- glossary ---------- */
const GLOSS = [
  ["to vibrate", "vibrar"], ["air column", "columna de aire"], ["amplifier", "amplificador"], ["bevelled edge (bevel)", "bisel"], ["bow", "arco"], ["bowed", "frotada"], ["brass", "viento metal"], ["circuit", "circuito"], ["single reed", "caña simple"], ["double reed", "caña doble"], ["electrophone", "electrófono"], ["fingerholes", "agujeros (para los dedos)"], ["hammer", "macillo"], ["idiophone", "idiófono"], ["loudspeaker (speaker)", "altavoz"], ["membrane", "membrana (parche)"], ["membranophone", "membranófono"], ["mouthpiece", "boquilla"], ["percussion", "percusión"], ["pick (plectrum)", "púa"], ["plucked", "pulsada"], ["soundboard", "tabla armónica"], ["string", "cuerda"], ["struck", "percutida"], ["wind", "viento"],
];
const ALL_DEFS = [...THEORY, ...TRAPS, ...SURPRISES];
$("#credit-list").innerHTML = ALL_DEFS.filter(d => SOUNDS[d.key]).map(d => { const s = SOUNDS[d.key];
  return `<li><b>${d.name}</b>: <a href="${s.page}" target="_blank" rel="noopener">${s.title}</a>, by ${s.author}. Trimmed to 8 s. ${s.licUrl ? `<a href="${s.licUrl}" target="_blank" rel="noopener">${s.licence}</a>` : s.licence}.</li>`; }).join("");
$("#gloss").innerHTML = GLOSS.map(([en, es]) => `<div><dt>${en}</dt><dd lang="es">${es}</dd></div>`).join("");

/* ---------- lab ---------- */
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const L = { queue: [], i: 0, results: [], mounted: null };
const labRoot = $("#lab-body");

function labIntro() {
  cleanup();
  labRoot.innerHTML = `
    <h1>The lab</h1>
    <p class="lede">${TRAPS.length + SURPRISES.length} instruments. Some are tricky, some you may not know. About 20 minutes.</p>
    <p class="es-line">${TRAPS.length + SURPRISES.length} instrumentos. Algunos tienen trampa y otros quizá no los conozcas. Unos 20 minutos.</p>
    <ol class="qs">
      <li><span class="n">1</span><div><b>Press play</b>Look at the part that moves in colour.<p class="es-line">Pulsa play y mira la parte que se mueve en color.</p></div></li>
      <li><span class="n">2</span><div><b>What vibrates?</b>Choose the family.<p class="es-line">¿Qué vibra? Elige la familia.</p></div></li>
      <li><span class="n">3</span><div><b>How?</b>Choose the subfamily.<p class="es-line">¿Cómo? Elige la subfamilia.</p></div></li>
    </ol>
    <div class="row"><button class="btn" id="lab-start">Start the lab</button></div>`;
  $("#lab-start").addEventListener("click", () => { L.queue = shuffle([...TRAPS, ...SURPRISES]); L.i = 0; L.results = []; labItem(); });
}

function cleanup() { if (L.mounted) { L.mounted.destroy(); L.mounted = null; } }

function labItem() {
  cleanup();
  const d = L.queue[L.i], n = L.queue.length, r = { d, fam: null, sub: null };
  L.results.push(r);
  labRoot.innerHTML = `
    <div class="progress"><span>Instrument ${L.i + 1} of ${n}</span><span class="bar" aria-hidden="true"><i style="width:${(L.i / n) * 100}%"></i></span></div>
    <div class="quizwrap"><div class="quiz" id="quiz-card"></div><div class="panel" id="quiz-panel" aria-live="polite"></div></div>`;
  L.mounted = InstrumentsLab.mount($("#quiz-card"), [d]);
  step1(d, r);
  window.scrollTo({ top: 0 });
}

const optBtn = (k, en, es) => `<button class="opt" data-k="${k}"><b>${en}</b><small class="es-line">${es}</small></button>`;

function step1(d, r) {
  const p = $("#quiz-panel");
  p.innerHTML = `<p class="stepchip"><span>1</span>Step 1</p><h2>What vibrates?</h2>
    <p class="hint">Press play and look at the part in colour.</p><p class="es-line">¿Qué vibra? Pulsa play y mira la parte en color.</p>
    <div class="opts">${STEP1.map(o => optBtn(o.k, o.en, o.es)).join("")}</div><div id="fb1"></div>`;
  p.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
    const ok = b.dataset.k === d.family; r.fam = ok;
    mark(p, b, d.family);
    const F = FAM[d.family];
    $("#fb1").replaceWith(feedback(ok,
      `${ok ? "Yes!" : "Not quite."} ${d.what} So it is <b>${F.en.toLowerCase()}</b>.`,
      ok ? `¡Correcto! Es de ${F.es.toLowerCase()}.` : `No es eso. Es de ${F.es.toLowerCase()}: fíjate en qué se mueve en color.`,
      !ok && d.note ? d : null,
      d.family === "elec" ? ["See the answer", () => finish(d, r)] : ["Next: how?", () => step2(d, r)], d.why ? d : null));
  }));
}

function step2(d, r) {
  const p = $("#quiz-panel"), keys = STEP2[d.family], right = subOf(d);
  p.innerHTML = `<p class="stepchip"><span>2</span>Step 2: ${FAM[d.family].en.toLowerCase()}</p><h2>How do we make it vibrate?</h2>
    <p class="es-line">¿Cómo lo ponemos a vibrar?</p>
    <div class="opts">${keys.map(k => optBtn(k, SUB[k].en, SUB[k].es)).join("")}</div><div id="fb2"></div>`;
  p.querySelectorAll(".opt").forEach(b => b.addEventListener("click", () => {
    const ok = b.dataset.k === right; r.sub = ok;
    mark(p, b, right);
    $("#fb2").replaceWith(feedback(ok,
      `${ok ? "Yes!" : "Not quite."} ${d.how} So it is <b>${SUB[right].en.toLowerCase()}</b>.`,
      ok ? `¡Correcto! Es ${SUB[right].es.toLowerCase()}.` : `No es eso. Es ${SUB[right].es.toLowerCase()}.`,
      d.note ? d : null, ["See the answer", () => finish(d, r)], d.why ? d : null));
  }));
}

function mark(p, chosen, right) {
  p.querySelectorAll(".opt").forEach(b => {
    b.disabled = true;
    if (b.dataset.k === right) b.classList.add("right");
    else if (b === chosen) b.classList.add("wrong");
    else b.classList.add("dim");
  });
}

function feedback(ok, en, es, noteDef, [label, next], whyDef = null) {
  const el = h(`<div class="fb ${ok ? "ok" : "no"}"><p class="head">${ok ? "Correct" : "Look again"}</p><p>${en}</p><p class="es-line">${es}</p>
    ${!ok && whyDef ? `<p>${whyDef.why}</p><p class="es-line">${whyDef.whyEs}</p>` : ""}
    ${noteDef ? `<p class="note"><b>${noteDef.noteTitle || "Watch out!"}</b> ${noteDef.note}</p>` : ""}
    <div class="row"><button class="btn">${label}</button></div></div>`);
  $(".btn", el).addEventListener("click", next);
  setTimeout(() => { el.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); $(".btn", el).focus({ preventScroll: true }); }, 50);
  return el;
}

function finish(d, r) {
  $("#quiz-card .inst").classList.add("revealed");
  const last = L.i === L.queue.length - 1;
  const p = $("#quiz-panel");
  const sub = subOf(d);
  p.innerHTML = `<h2>${d.name}</h2>
    <p class="hint">${FAM[d.family].en}${sub ? `: ${SUB[sub].en.toLowerCase()}` : ""}</p>
    <p class="es-line">${d.es}</p>
    <div class="row"><button class="btn" id="next">${last ? "See my results" : "Next instrument"}</button></div>`;
  $("#next").addEventListener("click", () => { if (last) results(); else { L.i++; labItem(); } });
  $("#next").focus({ preventScroll: true });
}

function results() {
  cleanup();
  const R = L.results, fam = R.filter(r => r.fam).length, withSub = R.filter(r => r.sub !== null), sub = withSub.filter(r => r.sub).length;
  const m = x => x === null ? `<span class="mark na">no step 2</span>` : x ? `<span class="mark y">✓</span>` : `<span class="mark n">✗</span>`;
  const msg = fam === R.length ? "You applied the criterion every time!" : fam >= R.length * 0.7 ? "Good work. Check the ones with ✗ in the theory." : "Go back to the theory and try again. Look at what vibrates, not at the material or the keys.";
  try { const best = +localStorage.getItem("ilab-best") || 0; if (fam + sub > best) localStorage.setItem("ilab-best", fam + sub); } catch (e) {}
  labRoot.innerHTML = `<h1>Your results</h1><p class="lede">${msg}</p>
    <div class="score"><div><b>${fam} / ${R.length}</b>Step 1: family<p class="es-line">Paso 1: familia</p></div>
      <div><b>${sub} / ${withSub.length}</b>Step 2: subfamily<p class="es-line">Paso 2: subfamilia</p></div></div>
    <ul class="reslist">${R.map(r => `<li><span><b>${r.d.name}</b><br><small>${FAM[r.d.family].en}${subOf(r.d) ? ` / ${SUB[subOf(r.d)].en.toLowerCase()}` : ""}</small></span>${m(r.fam)}${m(r.sub)}</li>`).join("")}</ul>
    <div class="row"><button class="btn" id="again">Try again</button><a class="btn ghost" href="#/theory" style="text-decoration:none">Go to the theory</a></div>`;
  $("#again").addEventListener("click", () => { L.queue = shuffle([...TRAPS, ...SURPRISES]); L.i = 0; L.results = []; labItem(); });
  window.scrollTo({ top: 0 });
}

/* ---------- router ---------- */
const VIEWS = { "": "home", video: "video", theory: "theory", lab: "lab", glossary: "glossary" };
function route() {
  InstrumentsLab.stopSound();
  const key = (location.hash.replace(/^#\/?/, "") || "");
  const v = VIEWS[key] || "home";
  document.querySelectorAll(".view").forEach(s => s.hidden = s.id !== "view-" + v);
  document.querySelectorAll(".nav a").forEach(a => a.dataset.v === v ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  if (v !== "video") $("#video-main").pause();
  if (v === "theory") buildTheory();
  if (v === "lab" && !L.results.length && !L.mounted) labIntro();
  if (v !== "lab") { /* keep lab progress, but stop its animation */ if (L.mounted) L.mounted.items.forEach(it => { if (it.on) it.el.querySelector(".play").click(); }); }
  document.title = { home: "Instruments Lab", video: "Video · Instruments Lab", theory: "Theory · Instruments Lab", lab: "Lab · Instruments Lab", glossary: "Glossary · Instruments Lab" }[v];
  $("#view-" + v).focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}
addEventListener("hashchange", route);
route();
})();
