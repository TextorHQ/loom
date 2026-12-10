// The agent: a mind held in a hard glass shell. A flat core glows inside and bounces off the glass;
// its light shines through the glass onto the page. Drawn on a canvas, no dependencies.

export const states = {
  idle: { word: "Here", glow: 0.6, eye: 1, dim: 0, size: 1, look: [0, 0] },
  listening: { word: "Listening", glow: 0.9, eye: 1.25, dim: 0, size: 1.06, look: [0, 0.7] },
  thinking: { word: "Thinking", glow: 0.75, eye: 0.85, dim: 0, size: 0.98, look: [0.75, -0.8] },
  speaking: { word: "Answering", glow: 1, eye: 1, dim: 0, size: 1.03, look: [0, 0.15] },
  done: { word: "Done", glow: 1, eye: 1, dim: 0, size: 1.05, look: [0, 0] },
  stuck: { word: "Stuck", glow: 0.35, eye: 0.75, dim: 0.6, size: 0.92, look: [-0.4, 0.5] },
};

/** How far the core's centre may travel from the shell's centre, as a share of the shell's radius. */
export const reach = 0.36;

/** Where the core rests when nothing moves: weight settles it low in the glass. */
export const rest = { idle: 0.3, listening: 0.33, thinking: 0.2, speaking: 0.26, done: 0.3, stuck: 0.36 };

/** How each state moves the core. gravity: its weight. hop: how often it jumps (per second) and how hard. */
const moves = {
  idle: { gravity: 3.4, drag: 0.3, hops: 0.5, hop: 1.6, spin: 1.1 },
  listening: { gravity: 3.4, drag: 0.6, hops: 1.1, hop: 1.2, spin: 0.4 },
  thinking: { gravity: 2.6, drag: 0.12, hops: 2.4, hop: 2.6, spin: 2.4 },
  speaking: { gravity: 3.4, drag: 0.4, hops: 0, hop: 0, spin: 0.6 },
  done: { gravity: 3.8, drag: 0.15, hops: 0, hop: 0, spin: 0.6 },
  stuck: { gravity: 4.5, drag: 1.8, hops: 0.12, hop: 0.6, spin: 0.2 },
};

/**
 * One step of the core's bounce. Pure: give it the core, the state, the time step in seconds, the agent's pace,
 * a random source and an extra upward push (a syllable, or the leap when done). Positions are shares of the shell's radius.
 * The core has weight: it falls, hits the glass, keeps most of its speed and shoves the glass a little.
 */
export function step(core, state, dt, pace = 1, random = Math.random, push = 0) {
  const m = moves[state];
  let { x, y, vx, vy, hit, nx, ny } = core;
  vy += m.gravity * dt;
  if (random() < dt * m.hops * pace) { vy -= m.hop * (0.7 + random() * 0.5); vx += (random() - 0.5) * m.spin; }
  if (push) vy -= push;
  vx *= 1 - m.drag * dt; vy *= 1 - m.drag * dt;
  const speed = Math.hypot(vx, vy), max = 4;
  if (speed > max) { vx *= max / speed; vy *= max / speed; }
  x += vx * dt * pace; y += vy * dt * pace;
  let shove = 0;
  const d = Math.hypot(x, y);
  if (d > reach) {
    const ux = x / d, uy = y / d, toward = vx * ux + vy * uy;
    x = ux * reach; y = uy * reach;
    if (toward > 0) {
      vx -= 1.78 * toward * ux; vy -= 1.78 * toward * uy;
      const along = -vx * uy + vy * ux;
      vx += uy * along * 0.08; vy -= ux * along * 0.08;
      hit = Math.min(1, hit + toward * 0.45); nx = ux; ny = uy; shove = toward > 0.15 ? toward : 0;
    }
  }
  return { x, y, vx, vy, hit: Math.max(0, hit - dt * 6), nx, ny, shove };
}

const lerp = (a, b, k) => a + (b - a) * k;
const rgba = (hex, a) => {
  const n = parseInt(hex.trim().slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`;
};
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const dark = (el) => {
  const theme = el.ownerDocument.documentElement.dataset.theme;
  return theme ? theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
};
function lightOf(el, name) {
  const css = getComputedStyle(el);
  const part = (p) => css.getPropertyValue(`--agent-${name}-${p}`).trim();
  if (!part("mid")) throw new Error(`No agent light named "${name}". Load Loom's tokens.css, or pick one from docs/color.md.`);
  return { light: part("light"), mid: part("mid"), deep: part("deep") };
}

/**
 * Draws an agent on a canvas and keeps it alive until stop().
 * light: a light name from the tokens. pace: how quick the agent is (0.5 to 1.5). eyeGap: how far apart its eyes sit.
 */
export function agent(canvas, { light = canvas.dataset.light, state = canvas.dataset.state ?? "idle", pace = 1, eyeGap = 0.3 } = {}) {
  const hues = lightOf(canvas, light);
  const ctx = canvas.getContext("2d");
  const s = { ...states[state], lx: 0, ly: 0, smile: 0, sad: 0 };
  let current = state, core = { x: 0, y: 0, vx: 0.6, vy: -0.4, hit: 0, nx: 0, ny: 1, shove: 0 };
  const glass = { x: 0, y: 0, vx: 0, vy: 0 };
  let blink = 0, blinkIn = 1 + Math.random() * 3, leap = false, amp = 0, ampTo = 0, syllable = 0;
  let glance = [0, 0], glanceTo = [0, 0], glanceIn = 2, look = [0, 0], frame = 0, last = 0;

  function size() {
    const r = canvas.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    const w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    return { w: r.width, h: r.height, dpr };
  }

  function tick(dt) {
    const T = states[current], k = 1 - Math.pow(0.003, dt), calm = still();
    for (const key of ["glow", "eye", "dim", "size"]) s[key] = lerp(s[key], T[key], k);
    s.lx = lerp(s.lx, T.look[0] + glance[0] + look[0], k * 1.6);
    s.ly = lerp(s.ly, T.look[1] + glance[1] + look[1], k * 1.6);
    s.smile = lerp(s.smile, current === "done" ? 1 : 0, k);
    s.sad = lerp(s.sad, current === "stuck" ? 1 : 0, k);
    if (calm) {
      blink = 0; glance = [0, 0]; amp = current === "speaking" ? 0.6 : 0;
      core = { x: 0, y: rest[current], vx: 0, vy: 0, hit: 0, nx: 0, ny: 1, shove: 0 };
      Object.assign(glass, { x: 0, y: 0, vx: 0, vy: 0 });
      return;
    }
    blinkIn -= dt; if (blinkIn < 0) { blink = 1; blinkIn = (2.2 + Math.random() * 4) / pace; }
    blink = Math.max(0, blink - dt * 7);
    glanceIn -= dt * pace;
    if (glanceIn < 0) { glanceIn = 1.5 + Math.random() * 3.5; glanceTo = Math.random() < 0.4 ? [0, 0] : [Math.random() * 1.6 - 0.8, Math.random() * 1.2 - 0.6]; }
    glance = glance.map((g, i) => lerp(g, glanceTo[i] * (current === "idle" ? 1 : 0.35), 1 - Math.pow(0.0005, dt)));
    let push = 0;
    if (current === "speaking") { syllable -= dt; if (syllable < 0) { syllable = 0.08 + Math.random() * 0.15; ampTo = Math.random() < 0.2 ? 0.1 : 0.5 + Math.random() * 0.5; push = ampTo * 1.2; } } else ampTo = 0;
    amp = lerp(amp, ampTo, 1 - Math.pow(0.0002, dt));
    if (leap) { push += 3.4; leap = false; }
    core = step(core, current, dt, pace, Math.random, push);
    glass.vx += core.nx * core.shove * 1.1 - glass.x * 260 * dt - glass.vx * 14 * dt;
    glass.vy += core.ny * core.shove * 1.1 - glass.y * 260 * dt - glass.vy * 14 * dt;
    glass.x += glass.vx * dt; glass.y += glass.vy * dt;
  }

  function draw() {
    const { w, h, dpr } = size(), night = dark(canvas);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const R = Math.min(w, h) * 0.3 * (1 + (s.size - 1) * 0.4);
    const cx = w / 2 + glass.x * R, cy = h / 2 + glass.y * R + s.dim * R * 0.04, fade = 1 - s.dim * 0.55;

    const reachOut = Math.min(R * 2.2, w / 2 - 1, h / 2 - 1 + R * 0.4);
    const glow = ctx.createRadialGradient(cx + core.x * R * 0.6, cy + core.y * R * 0.6, R * 0.3, cx, cy, reachOut);
    glow.addColorStop(0, rgba(hues.mid, (night ? 0.42 : 0.3) * s.glow * fade));
    glow.addColorStop(0.45, rgba(hues.mid, (night ? 0.16 : 0.1) * s.glow * fade));
    glow.addColorStop(1, rgba(hues.mid, 0));
    ctx.fillStyle = glow; ctx.fillRect(0, 0, w, h);

    ctx.save(); ctx.translate(cx, cy);
    ctx.fillStyle = night ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.55)";
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();

    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R * 0.94, 0, Math.PI * 2); ctx.clip();
    const rc = R * 0.52 * (1 + amp * 0.08 + (s.size - 1) * 0.6);
    const squash = core.hit * 0.22, angle = Math.atan2(core.ny, core.nx);
    ctx.translate(core.x * R, core.y * R); ctx.rotate(angle); ctx.scale(1 - squash, 1 + squash * 0.6); ctx.rotate(-angle);
    ctx.shadowColor = rgba(hues.mid, 0.9 * s.glow * fade); ctx.shadowBlur = R * 0.45 * s.glow * dpr;
    ctx.fillStyle = rgba(hues.mid, fade * 0.95 + 0.05); ctx.beginPath(); ctx.arc(0, 0, rc, 0, Math.PI * 2); ctx.fill();
    ctx.shadowBlur = 0;
    ctx.fillStyle = rgba(hues.light, 0.9 * fade); ctx.beginPath(); ctx.arc(-rc * 0.16, -rc * 0.18, rc * 0.66, 0, Math.PI * 2); ctx.fill();

    const open = Math.max(0, s.eye * (1 - blink)) * (1 - s.smile * 0.8);
    const ex = rc * eyeGap * 1.5, ey = -rc * 0.05 + s.ly * rc * 0.18, lx = s.lx * rc * 0.24;
    ctx.fillStyle = ctx.strokeStyle = rgba(hues.deep, 0.95); ctx.lineCap = "round";
    for (const side of [-1, 1]) {
      const x = side * ex + lx, narrow = current === "thinking" && side === 1 ? 0.55 : 1;
      if (s.smile > 0.3) { ctx.lineWidth = rc * 0.1; ctx.beginPath(); ctx.arc(x, ey + rc * 0.1, rc * 0.14, Math.PI * 1.2, Math.PI * 1.8); ctx.stroke(); }
      else if (open > 0.04) { ctx.beginPath(); ctx.ellipse(x, ey, rc * 0.08, rc * (0.03 + 0.13 * open * narrow), side * s.sad * 0.45, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.restore();

    ctx.strokeStyle = night ? rgba(hues.light, 0.55) : "rgba(22,20,20,0.28)"; ctx.lineWidth = Math.max(1.2, R * 0.05);
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = night ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.95)"; ctx.lineCap = "round";
    ctx.lineWidth = Math.max(1.2, R * 0.07); ctx.beginPath(); ctx.arc(0, 0, R * 0.8, Math.PI * 1.12, Math.PI * 1.38); ctx.stroke();
    ctx.lineWidth = Math.max(1, R * 0.05); ctx.beginPath(); ctx.arc(0, 0, R * 0.8, Math.PI * 1.46, Math.PI * 1.5); ctx.stroke();
    ctx.restore();
  }

  function loop(now) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now; tick(dt); draw();
    frame = requestAnimationFrame(loop);
  }
  frame = requestAnimationFrame(loop);

  return {
    /** Change the state: one of the keys of `states`. Say the state's word beside the agent too. */
    set(next) {
      if (!states[next]) throw new Error(`No agent state "${next}". Use one of ${Object.keys(states).join(", ")}.`);
      if (next === current) return;
      current = next; canvas.dataset.state = next;
      if (next === "done") leap = true;
    },
    /** Turn the eyes toward a point, each axis from -1 to 1. */
    look(x, y) { look = [x, y]; },
    stop() { cancelAnimationFrame(frame); },
  };
}

/** Brings every `canvas.agent-figure` under root to life. Returns the agents, in page order. */
export function mountAll(root = document) {
  return [...root.querySelectorAll("canvas.agent-figure")].map((canvas) => agent(canvas, { pace: Number(canvas.dataset.pace ?? 1) }));
}
