import { celebrate } from "./fireworks";
import { SONG, type Tone } from "./letter";

type Slot = [x: number, y: number];

// Where each photo rests once the pile opens up, as a fraction of the stage
// measured from its centre. The middle stays clear for the text.
const WIDE: Slot[] = [
  [-.41, .39], [-.42, -.33], [-.24, .35], [.2, .33], [-.25, -.36],
  [.43, .04], [-.4, .07], [.22, -.34], [.38, -.34], [.42, .3],
];
const TALL: Slot[] = [
  [-.27, -.19], [-.35, -.37], [-.34, .23], [.29, .2], [.3, -.4],
  [.35, -.21], [-.34, .41], [-.04, -.36], [-.04, .37], [.29, .325],
];
const TILT = [-3, -5, -3, 6, -4, 3, -4, 4, 5, 2];

type Scene = { el: HTMLElement; name: string; top: number; height: number; span: number; start: number; seconds: number };

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const out = (n: number) => 1 - (1 - n) ** 3;
const inOut = (n: number) => (n < .5 ? 4 * n ** 3 : 1 - (-2 * n + 2) ** 3 / 2);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** How long film mode waits after a touch, scroll or key before moving on. */
const REST = 7000;
/** How long the film waits for the song to start before going without it. */
const PATIENCE = 10000;
/** Seconds of each scene spent moving on to the next one. */
const MOVE = 1.1;
/** YouTube player states. */
const PLAYING = 1, PAUSED = 2;

export type Director = { setFilm(on: boolean): void; song(time?: number, state?: number): void; hold(on: boolean): void; reset(): void; stop(): void };

/**
 * Drives every pinned scene from one animation loop. Layout is measured only
 * when it changes, and scroll is eased so wheel steps do not show as jumps.
 */
export function direct(root: HTMLElement, onFilmEnd: () => void): Director {
  const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
  const one = (selector: string) => root.querySelector<HTMLElement>(selector)!;
  const stage = one(".lt-stage");
  const cards = all(".lt-stage .lt-photo");
  const few = one(".lt-few");
  const trips = all("[data-trip]");
  const days = all("[data-day]");
  const stars = all(".lt-star");
  const count = one(".lt-count");
  const hands = one(".lt-hands");
  const love = one(".lt-love");
  const bricks = all(".lt-brick");
  const words = new Map(all("[data-scene]").map(el => [el.dataset.scene!, Array.from(el.querySelectorAll<HTMLElement>("[data-word]"))]));

  let scenes: Scene[] = [];
  let size = { width: 0, height: 0, view: 0, card: [] as number[] };
  let y = scrollY;
  let frame = 0;
  let last = 0;
  let trip = -1;
  let join = 0;
  let holding = false;
  let film = false;
  let clock = 0;
  let restUntil = 0;
  let waitUntil = 0;
  let moved = false;
  const song = { time: 0, state: -1, heard: 0 };

  function measure() {
    let start = 0;
    scenes = all("[data-scene]").map(el => {
      const pin = el.querySelector<HTMLElement>(".lt-pin");
      const height = el.offsetHeight;
      const seconds = Number(el.dataset.seconds) || 0;
      start += seconds;
      return {
        el, name: el.dataset.scene!, height,
        top: el.getBoundingClientRect().top + scrollY,
        span: pin ? Math.max(1, height - pin.offsetHeight) : 1,
        start: start - seconds,
        seconds,
      };
    });
    size = { width: stage.offsetWidth, height: stage.offsetHeight, view: innerHeight, card: cards.map(c => c.offsetWidth) };
    wake();
  }

  const tone = (value: string) => { if (root.dataset.tone !== value) root.dataset.tone = value as Tone; };

  function reveal(name: string, p: number, from: number, to: number) {
    const items = words.get(name)!;
    let on = 0;
    items.forEach((item, i) => {
      const lit = p >= mix(from, to, i / items.length) && p > 0;
      if (lit) on++;
      item.classList.toggle("is-on", lit);
    });
    return on;
  }

  function showTrip(next: number) {
    if (next === trip) return;
    trips[trip]?.querySelector("video")?.pause();
    trip = next;
    trips.forEach((el, i) => el.classList.toggle("is-on", i === trip));
    days.forEach((el, i) => el.classList.toggle("is-on", i === trip));
    // Refused in low-power mode; the still photo underneath is enough.
    trips[trip]?.querySelector("video")?.play().catch(() => {});
  }

  function pile(p: number) {
    const { width, height } = size;
    const tall = width < height * .9;
    const slots = tall ? TALL : WIDE;
    // Begins a little early so the first photo is already there on arrival.
    const time = .8 + p * (cards.length + 2);
    const spread = inOut(clamp((time - cards.length - .1) / 1.3));
    cards.forEach((card, i) => {
      const land = out(clamp((time - i) / .7));
      const wide = card.dataset.wide === "true";
      const small = ((tall ? (wide ? .37 : .27) : (wide ? .19 : .13)) * width) / size.card[i];
      const [x, top] = slots[i % slots.length];
      const px = mix((i % 3 - 1) * 8, x * width, spread);
      const py = mix((1 - land) * height, top * height, spread);
      const turn = TILT[i % TILT.length] + (1 - land) * (i % 2 ? 22 : -22);
      card.style.transform = `translate(-50%,-50%) translate(${px.toFixed(1)}px,${py.toFixed(1)}px) rotate(${turn.toFixed(2)}deg) scale(${mix(1, small, spread).toFixed(3)})`;
      card.style.visibility = land > 0 ? "visible" : "hidden";
    });
    few.classList.toggle("is-on", spread > .7);
    const top = Math.min(cards.length - 1, Math.max(0, Math.floor(time - .35)));
    return spread > .3 ? "paper" : cards[top].dataset.tone!;
  }

  function draw(step: number) {
    const middle = y + size.view * .5;
    const current = scenes.find(s => middle < s.top + s.height) ?? scenes[scenes.length - 1];
    let next = current.el.dataset.tone ?? "paper";

    for (const scene of scenes) {
      const near = scene.top < y + size.view * 1.2 && scene.top + scene.height > y - size.view * .2;
      const p = clamp((y - scene.top) / scene.span);
      if (!near) {
        if (scene.name === "trips") showTrip(-1);
        continue;
      }
      let own: string | undefined;
      switch (scene.name) {
        case "thanks":
          own = ["paper", "yellow", "red", "blue"][Math.max(0, reveal("thanks", p, 0, .75) - 4)];
          break;
        case "gift": case "fun": case "human": case "worth": case "tsun": case "song": case "life":
        case "support": case "apart": case "forever": case "busy":
          reveal(scene.name, p, 0, .5);
          if (scene.name === "apart") scene.el.style.setProperty("--draw", clamp((p - .15) / .4).toFixed(3));
          break;
        case "wall": {
          bricks.forEach((brick, i) => {
            if (p > .2 + ((i * .618034) % 1) * .22) brick.classList.add("is-down");
            else if (p < .1) brick.classList.remove("is-down");
          });
          break;
        }
        case "trips":
          showTrip(Math.min(trips.length - 1, Math.floor(p * trips.length)));
          own = trips[trip].dataset.tone;
          break;
        case "nights": {
          const lit = Math.round(clamp(p / .8) * stars.length);
          stars.forEach((star, i) => { if (i < lit) star.classList.add("is-lit"); });
          count.textContent = String(root.querySelectorAll(".lt-star.is-lit").length);
          reveal("nights", p, 0, .85);
          break;
        }
        case "photos": own = pile(p); break;
        case "sorry": reveal("sorry", p, 0, .7); break;
        case "year": {
          const rolled = p > .35;
          if (rolled && !scene.el.classList.contains("is-rolled")) celebrate();
          scene.el.classList.toggle("is-rolled", rolled);
          own = rolled ? "blue" : "paper";
          break;
        }
        case "wish": reveal("wish", p, 0, .5); break;
        case "promise":
          // Only ever moves closer: letting go of the button never undoes it.
          join = Math.max(join, clamp((p - .25) / .4), holding ? Math.min(1, join + step / 2.6) : 0);
          reveal("promise", join === 1 ? 1 : p, 0, .5);
          hands.style.setProperty("--apart", (1 - inOut(join)).toFixed(3));
          if (join === 1 && !hands.classList.contains("is-joined")) {
            hands.classList.add("is-joined");
            celebrate();
          }
          break;
        case "love":
          love.style.setProperty("--grow", (.45 + .55 * out(clamp(p / .7))).toFixed(3));
          reveal("love", p, .1, .7);
          break;
      }
      if (scene === current && own) next = own;
    }
    tone(next);
  }

  /** Where the page should be at a moment of the film: hold, then move on. */
  function place(time: number) {
    const last = scenes.findIndex(s => s.name === "end");
    const i = Math.min(last, Math.max(0, scenes.findIndex(s => time < s.start + s.seconds)));
    const scene = scenes[i];
    if (i === last || time >= scene.start + scene.seconds && scene.name === "end") return scenes[last].top;
    const into = time - scene.start;
    const still = scene.seconds - MOVE;
    const pinned = scene.span > 1 ? scene.span : 0;
    if (into <= still) return scene.top + pinned * clamp(into / still);
    return mix(scene.top + pinned, scenes[i + 1].top, inOut(clamp((into - still) / MOVE)));
  }

  /** The moment of the film that matches a scroll position. */
  function momentOf(top: number) {
    let low = 0;
    let high = SONG.seconds;
    for (let i = 0; i < 24; i++) {
      const middle = (low + high) / 2;
      if (place(middle) < top) low = middle;
      else high = middle;
    }
    return low;
  }

  function roll(now: number, step: number) {
    const playing = song.state === PLAYING;
    if (now < restUntil) {
      moved = true;
      return;
    }
    if (song.state === PAUSED || (!playing && now < waitUntil)) return;
    if (moved) {
      // The song already started while the envelope was opening.
      clock = scrollY < 10 && playing ? Math.min(5, song.time) : momentOf(scrollY);
      moved = false;
    }
    // Stretch or squeeze what is left so the letter and the song end together.
    const songTime = song.time + (playing ? (now - song.heard) / 1000 : 0);
    const rate = playing ? Math.min(2.5, Math.max(.5, (SONG.seconds - clock) / Math.max(1, SONG.seconds - songTime))) : 1;
    clock += step * rate;
    scrollTo({ top: place(clock), behavior: "instant" });
    if (clock >= scenes.find(s => s.name === "end")!.start) {
      film = false;
      onFilmEnd();
    }
  }

  function tick(now: number) {
    frame = 0;
    const passed = (now - (last || now)) / 1000;
    const step = Math.min(.05, passed);
    last = now;
    const gap = scrollY - y;
    // Follow closely, but never animate across a long jump.
    y = Math.abs(gap) < .5 || Math.abs(gap) > size.view * 2 ? scrollY : y + gap * (1 - Math.exp(-14 * step));
    draw(step);
    // A slow phone drops frames, not time, so the film keeps up with the song.
    if (film) roll(now, Math.min(.5, passed));
    if (film || (holding && join < 1) || Math.abs(scrollY - y) >= .5) wake();
    else last = 0;
  }
  const wake = () => { frame ||= requestAnimationFrame(tick); };

  const rest = () => { restUntil = performance.now() + REST; };
  const light = (event: PointerEvent) => {
    const star = document.elementFromPoint(event.clientX, event.clientY)?.closest(".lt-star");
    const brick = event.type === "pointerdown" && document.elementFromPoint(event.clientX, event.clientY)?.closest(".lt-brick");
    if (brick) brick.classList.add("is-down");
    if (star && !star.classList.contains("is-lit")) {
      star.classList.add("is-lit");
      wake();
    }
  };

  const observer = new ResizeObserver(measure);
  observer.observe(root);
  const controller = new AbortController();
  const options = { signal: controller.signal, passive: true };
  addEventListener("scroll", wake, options);
  addEventListener("resize", measure, options);
  addEventListener("pointermove", light, options);
  addEventListener("pointerdown", light, options);
  for (const type of ["wheel", "touchstart", "touchmove", "pointerdown", "keydown"]) addEventListener(type, rest, options);
  measure();

  return {
    setFilm(on) {
      film = on;
      moved = true;
      restUntil = 0;
      waitUntil = performance.now() + (scrollY < 10 ? PATIENCE : 0);
      last = 0;
      wake();
    },
    song(time, state) {
      if (state !== undefined) song.state = state;
      if (time !== undefined) {
        song.time = time;
        song.heard = performance.now();
      }
      wake();
    },
    hold(on) {
      holding = on;
      wake();
    },
    reset() {
      film = holding = false;
      join = 0;
      song.time = 0;
      song.state = -1;
      bricks.forEach(brick => brick.classList.remove("is-down"));
      hands.classList.remove("is-joined");
      stars.forEach(star => star.classList.remove("is-lit"));
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      controller.abort();
      observer.disconnect();
      showTrip(-1);
      delete root.dataset.tone;
    },
  };
}
