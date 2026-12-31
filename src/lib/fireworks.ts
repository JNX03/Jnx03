type Burst = { at: number; x: number; y: number; reach: number; count: number };
type Spark = { x: number; y: number; vx: number; vy: number; born: number; size: number; spin: number; color: string };

const COLORS = ["#ffcc00", "#ffffff", "#ff8da4", "#34c759", "#ff3b30"];
const HEARTS = ["#ffffff", "#ffc2cf", "#ffcc00"];
const LIFE = 1.7;

let live = 0;

function show(bursts: Burst[], hearts: boolean) {
  // Rapid taps must not pile up canvases.
  if (live >= 4) return;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (!context) return;
  live++;
  canvas.className = "lt-fireworks";
  canvas.setAttribute("aria-hidden", "true");
  const ratio = Math.min(2, devicePixelRatio);
  const width = innerWidth;
  const height = innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);
  document.body.append(canvas);

  const heart = new Path2D("M0 .9C-1.5-.1-1-1-.5-1-.2-1 0-.8 0-.55 0-.8.2-1 .5-1 1-1 1.5-.1 0 .9Z");
  const colors = hearts ? HEARTS : COLORS;
  let sparks: Spark[] = [];
  let next = 0;
  let last = 0;
  let time = 0;

  function tick(now: number) {
    const step = Math.min(.04, (now - (last || now)) / 1000);
    last = now;
    time += step;
    while (next < bursts.length && time >= bursts[next].at) {
      const { x, y, reach, count } = bursts[next];
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const speed = reach * (i % 2 ? 1 : .6) * (.85 + Math.random() * .3);
        sparks.push({
          x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, born: time,
          size: hearts ? 9 + Math.random() * 9 : 2.5 + Math.random() * 3,
          spin: hearts ? (Math.random() - .5) * .8 : 0,
          color: colors[(next + (i % 3)) % colors.length],
        });
      }
      next++;
    }
    context!.clearRect(0, 0, width, height);
    sparks = sparks.filter(s => time - s.born < LIFE);
    for (const s of sparks) {
      const drag = Math.exp(-2.6 * step);
      s.vx *= drag;
      s.vy = s.vy * drag + 130 * step;
      s.x += s.vx * step;
      s.y += s.vy * step;
      const size = s.size * Math.sqrt(1 - (time - s.born) / LIFE);
      context!.save();
      context!.translate(s.x, s.y);
      context!.rotate(s.spin);
      context!.scale(size, size);
      context!.fillStyle = s.color;
      if (hearts) context!.fill(heart);
      else {
        context!.beginPath();
        context!.arc(0, 0, 1, 0, Math.PI * 2);
        context!.fill();
      }
      context!.restore();
    }
    if (next < bursts.length || sparks.length) requestAnimationFrame(tick);
    else {
      canvas.remove();
      live--;
    }
  }
  requestAnimationFrame(tick);
}

/** A few seconds of fireworks, kept to the top and edges, clear of the text. */
export function celebrate() {
  const reach = Math.min(innerWidth, innerHeight) * .55;
  show([[.2, .2, .2], [.6, .82, .16], [1.05, .32, .07], [1.5, .12, .34], [1.85, .88, .3]]
    .map(([at, x, y]) => ({ at, x: x * innerWidth, y: y * innerHeight, reach, count: 46 })), false);
}

/** Hearts from one point, for taps. */
export function hearts(x: number, y: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  show([{ at: 0, x, y, reach: 620, count: 16 }], true);
}
