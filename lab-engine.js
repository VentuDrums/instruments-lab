/* Instruments Lab · animation engine
   Each instrument = static SVG drawing + a list of animators.
   Only the part that vibrates moves (Mayer: signalling, coherence). */
(() => {
const NS = "http://www.w3.org/2000/svg";
const RM = matchMedia("(prefers-reduced-motion: reduce)");
const f1 = n => n.toFixed(1);
const mk = (p, tag, a = {}) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };

/* one percussive stroke per period: contact, small rebound, lift easing out, hold, fall accelerating */
function strokeCurve(c) {
  if (c < 0.05) return 0;
  if (c < 0.12) return 0.12 * Math.sin(Math.PI * (c - 0.05) / 0.07);
  if (c < 0.6) return 1 - Math.pow(1 - (c - 0.12) / 0.48, 3);
  if (c < 0.75) return 1;
  return 1 - Math.pow((c - 0.75) / 0.25, 2);
}

const A = {};

/* a vibration wave travelling along an air column, a → b */
A.air = (svg, c) => {
  const g = svg.querySelector(c.layer || ".fx");
  const up = mk(g, "path", { class: "ghost", "stroke-width": 1.3 });
  const dn = mk(g, "path", { class: "ghost", "stroke-width": 1.3 });
  const w = mk(g, "path", { class: "vib", "stroke-width": c.width || 3 });
  const [ax, ay] = c.a, [bx, by] = c.b, L = Math.hypot(bx - ax, by - ay);
  const dx = (bx - ax) / L, dy = (by - ay) / L, nx = -dy, ny = dx, lam = c.lam || 58, N = Math.max(24, Math.round(L / 3.5));
  return (t, e, rm) => {
    const om = 2 * Math.PI * (rm ? 1.2 : 2.6), Am = (rm ? 0.4 : 1) * (c.amp || 6) * e;
    let s1 = "", s2 = "", s3 = "";
    for (let i = 0; i <= N; i++) {
      const u = i / N, s = L * u, env = Math.min(1, u * 6, (1 - u) * 6), x = ax + dx * s, y = ay + dy * s;
      const o = Am * env * Math.sin(2 * Math.PI * s / lam - om * t), m = Am * env, cmd = i ? "L" : "M";
      s1 += cmd + f1(x + nx * o) + "," + f1(y + ny * o);
      s2 += cmd + f1(x + nx * m) + "," + f1(y + ny * m);
      s3 += cmd + f1(x - nx * m) + "," + f1(y - ny * m);
    }
    w.setAttribute("d", e > 0.01 ? s1 : "");
    up.setAttribute("d", s2); dn.setAttribute("d", s3);
    const op = (0.3 * e).toFixed(2); up.setAttribute("opacity", op); dn.setAttribute("opacity", op);
  };
};

/* breath entering the windway and the air jet flapping at the bevelled edge */
A.jet = (svg, c) => {
  const g = svg.querySelector(c.layer || ".fx");
  const jet = mk(g, "path", { class: "vib", "stroke-width": 2.6 });
  const br = []; for (let i = 0; i < 5; i++) br.push(mk(g, "circle", { r: 2.6, class: "vibf", opacity: 0 }));
  const [fx, fy] = c.from, [ex, ey] = c.edge;
  return (t, e, rm) => {
    const om = 2 * Math.PI * (rm ? 1.2 : 2.6), flap = (rm ? 2 : 5) * e * Math.sin(om * t * 1.5);
    jet.setAttribute("d", e > 0.01 ? `M${fx},${fy} C${f1(fx + (ex - fx) * 0.4)},${fy} ${f1(fx + (ex - fx) * 0.75)},${fy} ${f1(ex - 14)},${f1(fy + flap * 0.3)} S${f1(ex - 4)},${f1(ey + flap)} ${f1(ex + 6)},${f1(ey - 3 + flap)}` : "");
    jet.setAttribute("opacity", e.toFixed(2));
    br.forEach((b, i) => {
      const u = (t * (rm ? 0.35 : 0.8) + i / 5) % 1;
      b.setAttribute("cx", f1(fx - 20 + u * (ex - fx))); b.setAttribute("cy", fy);
      b.setAttribute("opacity", (e * Math.sin(Math.PI * u)).toFixed(2));
    });
  };
};

/* fast small rotation: a reed, a blade, a ringing body (optionally damped after each hit) */
A.osc = (svg, c) => {
  const el = svg.querySelector(c.sel), [px, py] = c.pivot;
  return (t, e, rm) => {
    let amp = (c.deg || 4) * e * (rm ? 0.35 : 1);
    if (c.T) amp *= Math.exp(-(t % c.T) * (c.decay || 3));
    const a = amp * Math.sin(2 * Math.PI * (rm ? (c.hz || 12) / 3 : (c.hz || 12)) * t + (c.phase || 0));
    el.setAttribute("transform", `rotate(${f1(a)} ${px} ${py})`);
  };
};

/* back-and-forth translation: buzzing lips, a bow gliding along its stick */
A.shift = (svg, c) => {
  const el = svg.querySelector(c.sel);
  return (t, e, rm) => {
    const k = (c.px || 2) * e * (rm ? 0.35 : 1) * Math.sin(2 * Math.PI * (rm ? Math.min(c.hz || 10, 1.5) : (c.hz || 10)) * t + (c.phase || 0));
    el.setAttribute("transform", `translate(${f1(c.axis[0] * k)} ${f1(c.axis[1] * k)})`);
  };
};

/* strings: standing wave between fixed ends, with the faint blur envelope of a real string.
   modes: bow (continuous) · strum (all, staggered) · seq (one after another) · hit (all, damped) */
A.strings = (svg, c) => {
  const g = svg.querySelector(c.layer || ".fx");
  const S = c.list.map((s, i) => ({
    s, up: mk(g, "path", { class: "ghost", "stroke-width": 1.1 }), dn: mk(g, "path", { class: "ghost", "stroke-width": 1.1 }),
    ln: mk(g, "path", { fill: "none", "stroke-linecap": "round", "stroke-width": c.sw || 1.6 }),
    f: (c.hz || 5.2) + i * (c.dhz || 1.1), ph: i * 1.3
  }));
  const n = S.length, T = c.T || 1.6, pl = c.plucker && svg.querySelector(c.plucker.sel), base = c.amp || 3;
  const level = (i, t, e) => {
    if (c.mode === "strum") { const cyc = t % T, ti = 0.12 * T * (n > 1 ? i / (n - 1) : 0), since = cyc >= ti ? cyc - ti : cyc - ti + T; return e * Math.exp(-since * (c.decay || 2.2)); }
    if (c.mode === "seq") { const since = ((t - i * T) % (n * T) + n * T) % (n * T); return e * Math.exp(-since * (c.decay || 1.3)); }
    if (c.mode === "hit") return e * Math.exp(-(t % T) * (c.decay || 2.5));
    return e;
  };
  return (t, e, rm) => {
    const N = 36, k0 = rm ? 0.4 : 1;
    S.forEach((o, i) => {
      const [x0, y0, x1, y1] = o.s, L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L, ny = (x1 - x0) / L;
      const lv = level(i, t, e), A0 = base * k0 * lv, ph = Math.sin(2 * Math.PI * (rm ? 1.5 : o.f) * t + o.ph);
      let a = "", b = "", d = "";
      for (let k = 0; k <= N; k++) {
        const u = k / N, x = x0 + (x1 - x0) * u, y = y0 + (y1 - y0) * u, m = A0 * Math.sin(Math.PI * u), v = m * ph, cmd = k ? "L" : "M";
        a += cmd + f1(x + nx * v) + "," + f1(y + ny * v);
        b += cmd + f1(x + nx * m) + "," + f1(y + ny * m);
        d += cmd + f1(x - nx * m) + "," + f1(y - ny * m);
      }
      o.ln.setAttribute("d", a);
      o.ln.style.stroke = e > 0.02 ? "var(--fam)" : "var(--quiet)";
      o.up.setAttribute("d", b); o.dn.setAttribute("d", d);
      const op = (0.35 * lv).toFixed(2); o.up.setAttribute("opacity", op); o.dn.setAttribute("opacity", op);
    });
    if (!pl) return;
    if (c.mode === "seq") {
      const k = Math.floor(t / T) % n, cyc = (t % T) / T, [x0, y0, x1, y1] = c.list[k], at = c.plucker.at || 0.5;
      const mx = x0 + (x1 - x0) * at, my = y0 + (y1 - y0) * at;
      const off = cyc < 0.1 ? -8 * (1 - cyc / 0.1) : 9 * Math.min(1, (cyc - 0.1) / 0.25);
      pl.setAttribute("transform", `translate(${f1(mx + off)} ${f1(my)})`);
    } else {
      const [[ax, ay], [bx, by]] = c.plucker.path, cyc = (t % T) / T;
      const u = cyc < 0.12 ? cyc / 0.12 : cyc < 0.5 ? 1 : 1 - (cyc - 0.5) / 0.5;
      pl.setAttribute("transform", `translate(${f1(ax + (bx - ax) * u)} ${f1(ay + (by - ay) * u)})`);
    }
    pl.setAttribute("opacity", e.toFixed(2));
  };
};

/* stick, mallet, hammer or beater: rotates about the hand; rests raised when stopped */
A.hitter = (svg, c) => {
  const el = svg.querySelector(c.sel), [px, py] = c.pivot, T = c.T || 1.25, D = c.deg || 36;
  return (t, e, rm) => {
    const a = strokeCurve((t % T) / T), lift = (rm ? D * 0.4 : D) * a * e + D * (1 - e);
    el.setAttribute("transform", `rotate(${f1(lift * (c.dir || 1))} ${px} ${py})`);
  };
};

/* a membrane: damped vibration from the moment of contact, with flexing rings */
A.membrane = (svg, c) => {
  const g = svg.querySelector(c.layer || ".fx"), el = svg.querySelector(c.sel), T = c.T || 1.25;
  const rings = [0.32, 0.56, 0.8].map(k => ({ k, el: mk(g, "ellipse", { cx: c.cx, cy: c.cy, fill: "none", "stroke-width": 1.6, opacity: 0, style: "stroke:var(--fam)" }) }));
  return (t, e, rm) => {
    const since = (t + (c.offset || 0)) % T, damp = Math.exp(-since * (c.decay || 4.2)) * e;
    const wob = (rm ? 1.2 : 3.4) * damp * Math.sin(2 * Math.PI * (rm ? 5 : 11) * since), s = (1 + wob / (c.stiff || 40)).toFixed(3);
    el.setAttribute("transform", c.axis === "x"
      ? `translate(${f1(-wob * 0.35)} 0) translate(${c.cx} ${c.cy}) scale(${s} 1) translate(${-c.cx} ${-c.cy})`
      : `translate(0 ${f1(wob * 0.35)}) translate(${c.cx} ${c.cy}) scale(1 ${s}) translate(${-c.cx} ${-c.cy})`);
    rings.forEach((r, i) => {
      const k = r.k + (rm ? 0 : 0.035 * Math.sin(2 * Math.PI * 11 * since - i * 1.4)) * damp;
      r.el.setAttribute("rx", f1(c.rx * k)); r.el.setAttribute("ry", f1(c.ry * k));
      r.el.setAttribute("opacity", (0.75 * damp).toFixed(2));
    });
  };
};

/* the body of an idiophone rings after each hit: bend, rotate or pulse; plus short vibration marks */
A.body = (svg, c) => {
  const el = svg.querySelector(c.sel), T = c.T || 1.25, g = svg.querySelector(c.layer || ".fx");
  const marks = (c.marks || []).map(([x, y, ang]) => ({ x, y, ang, el: mk(g, "path", { class: "vib", "stroke-width": 2, opacity: 0 }) }));
  return (t, e, rm) => {
    const since = (t + (c.offset || 0)) % T, damp = Math.exp(-since * (c.decay || 3)) * e;
    const v = damp * Math.sin(2 * Math.PI * (rm ? 4 : (c.hz || 14)) * since) * (rm ? 0.35 : 1);
    if (c.kind === "rot") el.setAttribute("transform", `rotate(${f1(v * (c.amp || 1.6))} ${c.cx} ${c.cy})`);
    else if (c.kind === "pulse") el.setAttribute("transform", `translate(${c.cx} ${c.cy}) scale(${(1 + v * (c.amp || 0.03)).toFixed(4)}) translate(${-c.cx} ${-c.cy})`);
    else if (c.kind === "bendx") el.setAttribute("transform", `translate(${c.cx} ${c.cy}) scale(${(1 + v * (c.amp || 0.05)).toFixed(4)} 1) translate(${-c.cx} ${-c.cy})`);
    else el.setAttribute("transform", `translate(${c.cx} ${c.cy}) scale(1 ${(1 + v * (c.amp || 0.05)).toFixed(4)}) translate(${-c.cx} ${-c.cy})`);
    marks.forEach((m, i) => {
      const r = 6 + ((since * 18 + i * 3) % 8), a = m.ang * Math.PI / 180, s = 0.6;
      m.el.setAttribute("d", `M${f1(m.x + r * Math.cos(a - s))},${f1(m.y + r * Math.sin(a - s))} A${f1(r)},${f1(r)} 0 0 1 ${f1(m.x + r * Math.cos(a + s))},${f1(m.y + r * Math.sin(a + s))}`);
      m.el.setAttribute("opacity", (0.9 * damp).toFixed(2));
    });
  };
};

/* electrophones: the signal travels, the cone moves, sound waves leave the loudspeaker */
A.speaker = (svg, c) => {
  const g = svg.querySelector(c.layer || ".fx"), cone = svg.querySelector(c.cone), cable = svg.querySelector(c.cable);
  const screen = c.screen && svg.querySelector(c.screen);
  const sig = []; for (let i = 0; i < 5; i++) sig.push(mk(g, "circle", { r: 3.6, class: "vibf", opacity: 0 }));
  const arcs = []; for (let i = 0; i < 3; i++) arcs.push(mk(g, "path", { class: "vib", "stroke-width": 2.2, opacity: 0 }));
  const [cx, cy] = c.center;
  return (t, e, rm) => {
    const pulse = (rm ? 0.02 : 0.06) * e * Math.sin(2 * Math.PI * (rm ? 1.5 : 4) * t);
    cone.setAttribute("transform", `translate(${cx} ${cy}) scale(${(1 + pulse).toFixed(3)}) translate(${-cx} ${-cy})`);
    if (screen) {
      const [sx, sy, sw] = c.screenBox; let d = "";
      for (let i = 0; i <= 30; i++) d += (i ? "L" : "M") + f1(sx + i * sw / 30) + "," + f1(sy - 6 * e * Math.sin(i / 30 * 4 * Math.PI - t * (rm ? 2 : 6)));
      screen.setAttribute("d", e > 0.01 ? d : "");
    }
    cable.style.stroke = e > 0.02 ? "var(--fam)" : "";
    const len = cable.getTotalLength();
    sig.forEach((s, i) => {
      const u = (t * (rm ? 0.25 : 0.6) + i / 5) % 1, pt = cable.getPointAtLength(u * len);
      s.setAttribute("cx", f1(pt.x)); s.setAttribute("cy", f1(pt.y)); s.setAttribute("opacity", (e * Math.sin(Math.PI * u)).toFixed(2));
    });
    const r0 = c.r0 || 36, ang = c.spread || 0.55, dir = (c.dir || 0) * Math.PI / 180;
    arcs.forEach((a, i) => {
      const u = (t * (rm ? 0.3 : 0.75) + i / 3) % 1, r = r0 + u * 30;
      a.setAttribute("d", `M${f1(cx + r * Math.cos(dir - ang))},${f1(cy + r * Math.sin(dir - ang))} A${f1(r)},${f1(r)} 0 0 1 ${f1(cx + r * Math.cos(dir + ang))},${f1(cy + r * Math.sin(dir + ang))}`);
      a.setAttribute("opacity", (e * (1 - u)).toFixed(2));
    });
  };
};

/* continuous turning (a crank, a wheel): speed follows the envelope, so it slows down to a stop */
A.spin = (svg, c) => {
  const el = svg.querySelector(c.sel); let ang = 0, last = null;
  return (t, e, rm) => {
    const dt = last === null ? 0 : Math.min(0.05, Math.max(0, t - last)); last = t;
    ang = (ang + 360 * (c.hz || 1) * e * dt * (rm ? 0.4 : 1)) % 360;
    if (c.dash) el.style.strokeDashoffset = (-ang / 360 * c.dash).toFixed(1);
    else el.setAttribute("transform", `rotate(${ang.toFixed(1)} ${c.pivot[0]} ${c.pivot[1]})`);
  };
};

/* ---------- cards ---------- */
const PLAY = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 3.5 L16.5 10 L6 16.5 Z" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>';
const STOP = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="4.5" y="4.5" width="11" height="11" rx="2.5" fill="currentColor"/></svg>';

function tagMarkup(d) {
  const [x, y, anchor] = d.tagAt || [200, 200, "middle"];
  const arrow = d.arrow ? `<path class="vib" d="M${d.arrow[0]},${d.arrow[1]} L${d.arrow[0]},${d.arrow[2]}" stroke-width="2"/>` : "";
  const labels = (d.labels || []).map(([txt, lx, ly, la]) => `<text class="small" x="${lx}" y="${ly}" text-anchor="${la || "middle"}">${txt}</text>`).join("");
  return `<g class="tag">${arrow}<text x="${x}" y="${y}" text-anchor="${anchor}">${d.tag}</text>${labels}</g>`;
}

function card(d, H = "h2") {
  const a = document.createElement("article");
  a.className = "inst"; a.dataset.family = d.family; a.dataset.inst = d.key;
  const [fam, ...rest] = d.path;
  a.innerHTML = `
    <div class="stage"><svg viewBox="0 0 400 210" role="img" aria-label="${d.name}. ${d.alt}">${d.svg}<g class="fx"></g>${d.top || ""}${tagMarkup(d)}</svg></div>
    <div class="body">
      <p class="path">${fam}${rest.length ? ` <span>/ ${rest.join(" / ")}</span>` : ""}</p>
      <div class="titlerow"><${H}>${d.name}</${H}><button class="play" aria-pressed="false" aria-label="Play ${d.name.toLowerCase()}">${PLAY}</button></div>
      <ol class="steps">
        <li><span class="n">1</span><div><b>What vibrates?</b>${d.what}</div></li>
        <li><span class="n">2</span><div><b>How?</b>${d.how}</div></li>
      </ol>
      ${d.note ? `<p class="note"><b>${d.noteTitle || "Watch out!"}</b> ${d.note}</p>` : ""}
      <button class="es" aria-expanded="false">ES</button>
      <p class="es-text" hidden>${d.es}</p>
    </div>`;
  return a;
}

/* ---------- real sound: one recording at a time, up to MAX s, short ones loop ---------- */
const MAX = 8;
const snd = { audio: null, owner: null, timer: 0 };
function soundStop() {
  const a = snd.audio, o = snd.owner; clearTimeout(snd.timer);
  snd.audio = null; snd.owner = null;
  if (a) { a.pause(); a.removeAttribute("src"); a.load(); }
  return o;
}
function soundStart(it, onEnd) {
  const s = (window.SOUNDS || {})[it.d.key]; if (!s) return;
  const a = new Audio(s.src); a.preload = "auto"; a.loop = true;
  snd.audio = a; snd.owner = it;
  a.play().catch(() => {});
  snd.timer = setTimeout(() => { if (snd.owner === it) onEnd(); }, MAX * 1000);
}

function mount(container, defs, opts = {}) {
  let dead = false;
  const items = defs.map(d => {
    const el = card(d, opts.heading); container.appendChild(el);
    const svg = el.querySelector(".stage svg");
    const fns = d.anim.map(cfg => A[cfg.type](svg, cfg));
    return { d, el, fns, on: false, e: 0, visible: true, rested: false };
  });
  let running = false, last = 0;
  const drawAll = (it, t) => it.fns.forEach(fn => fn(t, it.e, RM.matches));
  function frame(ms) {
    const t = ms / 1000, dt = Math.min(0.05, last ? t - last : 0.016); last = t;
    let busy = false;
    for (const it of items) {
      const target = it.on ? 1 : 0;
      it.e += (target - it.e) * (1 - Math.exp(-dt / (it.on ? 0.18 : 0.32)));
      if (Math.abs(target - it.e) < 0.002) it.e = target;
      if (dead) continue;
      if (it.e > 0 || it.on) { it.rested = false; if (it.visible) { drawAll(it, t); busy = true; } }
      else if (!it.rested) { drawAll(it, t); it.rested = true; }
    }
    if (busy) requestAnimationFrame(frame); else { running = false; last = 0; }
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
  items.forEach(it => {
    const btn = it.el.querySelector(".play");
    it.toggle = () => {
      it.on = !it.on;
      it.el.classList.toggle("playing", it.on);
      btn.setAttribute("aria-pressed", it.on);
      btn.setAttribute("aria-label", (it.on ? "Stop " : "Play ") + it.d.name.toLowerCase());
      btn.innerHTML = it.on ? STOP : PLAY;
      if (it.on) {
        const prev = soundStop(); if (prev && prev !== it && prev.on) prev.toggle();
        soundStart(it, () => { if (it.on) it.toggle(); });
      } else if (snd.owner === it) soundStop();
      kick();
    };
    btn.addEventListener("click", it.toggle);
    const es = it.el.querySelector(".es"), txt = it.el.querySelector(".es-text");
    es.addEventListener("click", () => { const open = es.getAttribute("aria-expanded") !== "true"; es.setAttribute("aria-expanded", open); txt.hidden = !open; });
    drawAll(it, 0);
  });
  const io = new IntersectionObserver(en => en.forEach(x => { const it = items.find(i => i.el === x.target); it.visible = x.isIntersecting; if (x.isIntersecting) kick(); }), { threshold: 0.05 });
  items.forEach(it => io.observe(it.el));
  const onVis = () => { if (!document.hidden) kick(); };
  document.addEventListener("visibilitychange", onVis);
  const destroy = () => { if (items.includes(snd.owner)) soundStop(); dead = true; io.disconnect(); document.removeEventListener("visibilitychange", onVis); };
  return { items, destroy };
}

window.InstrumentsLab = { mount, animators: A, stopSound: () => { const o = soundStop(); if (o && o.on) o.toggle(); } };
})();
