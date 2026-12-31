"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import LetterMatch from "@/components/LetterMatch";
import { SongPlayer, useSong } from "@/components/LetterSong";
import { hearts } from "@/lib/fireworks";
import { GAME, HANDS, PILE, SAND, SONG, TRIPS, type LetterPhoto } from "@/lib/letter";
import { direct, type Director } from "@/lib/letter-director";

const BRICKS = Array.from({ length: 60 }, (_, i) => i);
const STARS = Array.from({ length: 50 }, (_, i) => i);
/** Length of the opening animation in letter.css. */
const OPENING = 3900;
const CALM = "(prefers-reduced-motion: reduce)";

/** Resolves once the photos can be painted, so none pop in half-loaded. */
function ready(root: HTMLElement) {
  const images = Array.from(root.querySelectorAll<HTMLImageElement>(".lt-stage img, .lt-trips img"));
  const slow = new Promise(resolve => setTimeout(resolve, 6000));
  return Promise.race([Promise.allSettled(images.map(image => image.decode())), slow]);
}

function Photo({ photo, clip, ...rest }: { photo: LetterPhoto; clip?: string } & React.ComponentProps<"figure">) {
  return (
    <figure className="lt-photo" data-wide={photo.width > photo.height}
      style={{ "--ratio": photo.width / photo.height } as React.CSSProperties} {...rest}>
      <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="eager" draggable={false} />
      {clip && <video src={clip} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}
        onPlaying={e => e.currentTarget.classList.add("is-playing")}
        onPause={e => e.currentTarget.classList.remove("is-playing")} />}
    </figure>
  );
}

export default function Letter({ className }: { className: string }) {
  const root = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const director = useRef<Director>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [stage, setStage] = useState<"sealed" | "opening" | "open">("sealed");
  const [started, setStarted] = useState(false);
  const [film, setFilm] = useState(false);
  const [round, setRound] = useState(0);
  const { frame, playing, listen, toggle } = useSong((time, state) => director.current?.song(time, state));
  const sealed = stage === "sealed";

  // The page behind the envelope must not scroll until it is opened.
  useEffect(() => {
    document.documentElement.classList.toggle("lt-locked", stage !== "open");
    if (stage === "open") title.current?.focus({ preventScroll: true });
    return () => document.documentElement.classList.remove("lt-locked");
  }, [stage]);

  useEffect(() => {
    const element = root.current!;
    const calm = matchMedia(CALM);
    const before = history.scrollRestoration;
    history.scrollRestoration = "manual";
    const apply = () => {
      director.current?.stop();
      director.current = null;
      element.classList.toggle("is-live", !calm.matches);
      if (!calm.matches) director.current = direct(element, () => setFilm(false));
    };
    apply();
    calm.addEventListener("change", apply);
    return () => {
      calm.removeEventListener("change", apply);
      clearTimeout(timer.current);
      director.current?.stop();
      director.current = null;
      history.scrollRestoration = before;
    };
  }, []);

  function play(on: boolean) {
    setFilm(on);
    director.current?.setFilm(on);
  }

  function open(event: React.MouseEvent<HTMLButtonElement>) {
    if (!sealed) return;
    const seal = event.currentTarget.querySelector(".lt-seal")!.getBoundingClientRect();
    hearts(seal.x + seal.width / 2, seal.y + seal.height / 2);
    const calm = matchMedia(CALM).matches;
    const opened = performance.now();
    scrollTo({ top: 0, behavior: "instant" });
    setStage("opening");
    setStarted(true);
    ready(root.current!).then(() => {
      timer.current = setTimeout(() => {
        setStage("open");
        if (!calm) play(true);
      }, calm ? 0 : Math.max(0, OPENING - (performance.now() - opened)));
    });
  }

  function again() {
    play(false);
    director.current?.reset();
    scrollTo({ top: 0, behavior: "instant" });
    setRound(round + 1);
    setStarted(false);
    setStage("sealed");
  }

  const hold = (on: boolean) => director.current?.hold(on);

  return (
    <div className={`letter ${className}`} lang="th" ref={root} data-stage={stage}>
      <noscript><style>{".lt-gate,.lt-controls{display:none!important}"}</style></noscript>

      <div className="lt-gate" inert={stage === "open"}>
        <button className="lt-envelope" onClick={open} aria-label="เปิดจดหมายถึงคุณป๊อปปี้" disabled={!sealed}>
          <span className="lt-back" />
          <span className="lt-sheet">
            <span className="lt-fold lt-fold-top"><span className="lt-ink">ถึง</span></span>
            <span className="lt-fold lt-fold-middle"><span className="lt-ink">คุณป๊อปปี้</span></span>
            <span className="lt-fold lt-fold-bottom"><span className="lt-ink">♥</span></span>
          </span>
          <span className="lt-front"><span>ถึง คุณป๊อปปี้</span></span>
          <span className="lt-flap" />
          <span className="lt-seal"><i>♥</i><i>♥</i></span>
        </button>
        <p>แตะเพื่อเปิดจดหมาย</p>
        <span className="lt-flood" />
      </div>

      <div inert={stage !== "open"}>
        <section className="lt-hello" data-scene="hello" data-seconds="9" data-tone="blue">
          <h1 ref={title} tabIndex={-1}>
            <span>สวัสดีวันปีใหม่ครับบ</span>{" "}
            <span className="lt-name">คุณป๊อปปี้</span>
          </h1>
          <SongPlayer frame={frame} onReady={listen} started={started} />
          <p>เปิดเสียง แล้วค่อยๆ ดูไปด้วยกันนะ</p>
        </section>

        <section className="lt-scene" data-scene="thanks" data-seconds="8">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>ขอบคุณที่เข้ามา</span><span data-word>ในชีวิตเรา</span>{" "}
              <span data-word>ได้มาทำให้</span><span data-word>ชีวิตเรา</span><br />
              <span data-word className="lt-pill" data-hue="yellow">มีความสุข</span>{" "}
              <span data-word className="lt-pill" data-hue="red">มีความรัก</span>{" "}
              <span data-word className="lt-pill" data-hue="blue">มีความอบอุ่นนะ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="gift" data-seconds="5" data-tone="pink">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>คุณน่ะคือของขวัญ</span><br />
              <span data-word>ที่ดีที่สุดในปีนี้เลยนะ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="song" data-seconds="8" data-tone="purple">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>เพลงนี้ก็เป็นเพลงที่คุณ</span><span data-word>ส่งมาให้น่ะ</span><br />
              <span data-word>เราก็ยังไม่ลืม</span><br />
              <span data-word>และก็ยังคงฟังอยู่</span><span data-word>ตลอดเลยนะ</span>
            </p>
            <span className="lt-record" aria-hidden="true"><i>♪</i></span>
          </div>
        </section>

        <section className="lt-scene" data-scene="fun" data-seconds="5" data-tone="orange">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>ปีนี้ 2026</span>{" "}<span data-word>เป็นปีที่สนุกมากเลยนะ</span><br />
              <span data-word>เป็นหนึ่งในปี</span><span data-word>ที่ดีที่สุดของเรา</span>
            </p>
          </div>
        </section>

        <section className="lt-scene lt-trips" data-scene="trips" data-seconds="21">
          <div className="lt-pin">
            <div className="lt-side">
              <h2>ที่ได้ไปเที่ยวด้วยกัน<wbr />ตามเทศกาลต่างๆ</h2>
              <ol>
                {TRIPS.map(t => (
                  <li key={t.photo.src} data-day>
                    <span>{t.day}</span>{t.time && <> <span>{t.time}</span></>}
                    {t.note && <small>{t.note}</small>}
                  </li>
                ))}
              </ol>
            </div>
            <div className="lt-frames">
              {TRIPS.map(t => <Photo key={t.photo.src} photo={t.photo} clip={t.clip} data-trip data-tone={t.tone} />)}
            </div>
          </div>
        </section>

        <section className="lt-scene lt-play" data-scene="play" data-seconds="4" data-tone="purple">
          <div className="lt-pin">
            <h2>ได้เล่นเกมด้วยกันมากมาย</h2>
            <Photo photo={GAME} />
          </div>
        </section>

        <section className="lt-scene lt-nights" data-scene="nights" data-seconds="7" data-tone="night">
          <div className="lt-pin">
            <div className="lt-sky" aria-hidden="true">
              {STARS.map(i => (
                <i className="lt-star" key={i} style={{
                  // Golden-ratio steps: evenly spread, with no visible rows.
                  left: `${(4 + ((i * .618034) % 1) * 92).toFixed(2)}%`,
                  top: `${(4 + i * 1.88).toFixed(2)}%`,
                  scale: `${.7 + ((i * 29) % 7) / 10}`,
                }} />
              ))}
            </div>
            <p className="lt-say">
              <span data-word>ได้คุยกันในหลายๆ คืน</span><br />
              <span data-word>เกือบๆ จะ</span>{" "}
              <b><span className="lt-sr">50</span><span className="lt-count" aria-hidden="true">50</span></b>{" "}
              <span data-word>วันเลยนะ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene lt-photos" data-scene="photos" data-seconds="12" aria-label="รูปของเรา">
          <div className="lt-pin lt-stage">
            {PILE.map(p => <Photo key={p.photo.src} photo={p.photo} data-tone={p.tone} />)}
            <p className="lt-few">ถึงรูปจะยังไม่เยอะ</p>
          </div>
        </section>

        <section className="lt-scene lt-sorry" data-scene="sorry" data-seconds="6" data-tone="night">
          <div className="lt-pin">
            <p>
              <span data-word>ถึงปีนี้อาจจะมี</span><span data-word>เรื่องไม่ดีอยู่บ้าง</span>
            </p>
            <p><span data-word>เราขอโทษนะ</span></p>
          </div>
        </section>

        <section className="lt-scene lt-year" data-scene="year" data-seconds="7">
          <div className="lt-pin">
            <p>
              <span className="lt-line">เรามาเริ่มต้นใหม่ในปี</span>
              <span className="lt-sr"> 2027 </span>
              <span className="lt-digits" aria-hidden="true">
                202<span className="lt-roll"><span>6</span><span>7</span></span>
              </span>
              <span className="lt-line lt-together">ด้วยกันเถอะ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="human" data-seconds="11" data-tone="orange">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>คุณเป็นคนที่ทำให้เรา</span><span data-word>ได้รู้จัก</span><br />
              <span data-word>การใช้ชีวิต</span><span data-word>แบบคนปกติเลยนะ</span>
            </p>
            <p className="lt-aside">
              <span data-word>(แบบไม่ใช่ในฐานะหุ่นยนต์</span><span data-word>หรือเอเลี่ยนสปีชีส์ดาวอังคาร)</span>
            </p>
            <div className="lt-beings" aria-hidden="true">
              <svg viewBox="0 0 100 100"><path d="M50 24V10" stroke="currentColor" strokeWidth="6" /><circle cx="50" cy="9" r="7" fill="#f5302a" /><rect x="14" y="24" width="72" height="60" rx="16" fill="currentColor" /><circle cx="36" cy="50" r="9" fill="#ffcc00" /><circle cx="64" cy="50" r="9" fill="#ffcc00" /><path d="M36 70H64" stroke="#fff" strokeWidth="6" strokeLinecap="round" /></svg>
              <svg viewBox="0 0 100 100"><path d="M50 8C22 8 10 28 14 50 18 74 38 94 50 94S82 74 86 50C90 28 78 8 50 8Z" fill="#1f9d3f" /><ellipse cx="33" cy="50" rx="10" ry="16" transform="rotate(-24 33 50)" fill="#04340f" /><ellipse cx="67" cy="50" rx="10" ry="16" transform="rotate(24 67 50)" fill="#04340f" /><path d="M42 76Q50 82 58 76" stroke="#04340f" strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
            </div>
          </div>
        </section>

        <section className="lt-scene" data-scene="worth" data-seconds="6" data-tone="green">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>ได้รู้จักคุณค่าของชีวิต</span><br />
              <span data-word>ได้ลองอะไรใหม่ๆ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene lt-walled" data-scene="wall" data-seconds="11" data-tone="yellow">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              และที่สำคัญที่สุด<br />คุณได้ทำลาย<wbr />กำแพงความเชื่อ<br />ที่ไม่คิดจะเปิดใจ<wbr />ให้คนใหม่<br />อย่างคุณได้
            </p>
            <div className="lt-wall" aria-hidden="true">{BRICKS.map(i => <i className="lt-brick" key={i} />)}</div>
          </div>
        </section>

        <section className="lt-scene" data-scene="tsun" data-seconds="11" data-tone="red">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>สุดยอดจริงๆ เลยนะ</span><br />
              <span data-word>ที่ทำให้คนซึนๆ แบบเรา</span><span data-word>ไม่เชื่อมั่นในความรัก</span><br />
              <span data-word>สามารถกลับมารัก</span><span data-word>คนคนหนึ่ง</span><br />
              <span data-word>ที่ชื่อว่าป๊อปปี้ได้</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="wish" data-seconds="7" data-tone="yellow">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>ปีนี้ 2027</span>{" "}<span data-word>เราก็ขอให้ป๊อปปี้</span><br />
              <span data-word>มีความสุขมากๆ เลย</span><br />
              <span data-word>เจอแต่สิ่งดีๆ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="support" data-seconds="8" data-tone="blue">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>เราจะขอสนับสนุน ช่วยเหลือ</span><br />
              <span data-word>และซัพพอร์ตคุณ</span><span data-word>ตลอดนะ</span><br />
              <span data-word>ไม่ว่าเรื่องอะไรก็ตาม</span><br />
              <span data-word>เราพร้อมที่จะ</span><span data-word>เข้าไปช่วย</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="apart" data-seconds="8" data-tone="purple">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>ถึงเราอาจจะไม่ได้อยู่</span><br />
              <span data-word>ประเทศเดียวกัน</span>{" "}<span data-word>มหาลัยเดียวกัน</span><br />
              <span data-word>แต่ความรัก</span><span data-word>เป็นอันเดียวกันแน่นอน</span>
            </p>
            <svg className="lt-arc" viewBox="0 0 320 120" aria-hidden="true">
              <path d="M24 100Q160 -40 296 100" pathLength="1" />
              <circle cx="24" cy="100" r="11" /><circle cx="296" cy="100" r="11" />
              <path className="lt-arc-heart" d="M160 58C132 38 140 16 151 16 157 16 160 21 160 25 160 21 163 16 169 16 180 16 188 38 160 58Z" />
            </svg>
          </div>
        </section>

        <section className="lt-scene" data-scene="forever" data-seconds="9" data-tone="red">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>ไม่ต้องกลัวว่า</span><span data-word>เราจะหมดรักคุณ</span><br />
              <span data-word>จะเบื่อคุณ</span><br />
              <span data-word>จะไม่มีวันนั้นหรอกกกกก</span>
            </p>
            <p className="lt-say lt-always">
              <span data-word>เพราะ</span> <span data-word className="lt-pill" data-hue="red">ผม</span> <span data-word className="lt-pill" data-hue="red">รัก</span> <span data-word className="lt-pill" data-hue="red">คุณ</span> <span data-word className="lt-pill" data-hue="red">ตลอด</span> <span data-word className="lt-pill" data-hue="red">นะ</span>
            </p>
          </div>
        </section>

        <section className="lt-scene" data-scene="busy" data-seconds="7" data-tone="orange">
          <div className="lt-pin">
            <p className="lt-say lt-long">
              <span data-word>ชีวิตเราอาจจะยุ่งๆ บ้าง</span><br />
              <span data-word>แต่คุณก็ทักมาหา</span>{" "}<span data-word>มาคุยได้ตลอดนะ</span><br />
              <span data-word>ไม่ต้องห่วง</span>
            </p>
            <span className="lt-typing" aria-hidden="true"><i /><i /><i /></span>
          </div>
        </section>

        <section className="lt-scene lt-promise" data-scene="promise" data-seconds="11" data-tone="green">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>และเราสัญญาว่า</span><br />
              <span data-word>เราจะไม่ปล่อยมือ</span><span data-word>จากคุณ</span><br />
              <span data-word>เป็นอันเด็ดขาด</span>
            </p>
            <div className="lt-hands">
              <Image src={HANDS.jean.src} width={HANDS.jean.width} height={HANDS.jean.height} alt={HANDS.jean.alt} loading="eager" draggable={false} />
              <Image src={HANDS.poppy.src} width={HANDS.poppy.width} height={HANDS.poppy.height} alt={HANDS.poppy.alt} loading="eager" draggable={false} />
            </div>
            <button className="lt-hold" onPointerDown={() => hold(true)} onPointerUp={() => hold(false)}
              onPointerLeave={() => hold(false)} onPointerCancel={() => hold(false)} onContextMenu={e => e.preventDefault()}
              onKeyDown={e => { if (e.key === " " || e.key === "Enter") hold(true); }}
              onKeyUp={() => hold(false)} onBlur={() => hold(false)}>กดค้างไว้ จับมือกัน</button>
          </div>
        </section>

        <section className="lt-scene lt-love" data-scene="love" data-seconds="9" data-tone="red">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>และจะรักคุณ</span>
              <button className="lt-suki" lang="ja" aria-label="好き แตะเพื่อส่งหัวใจ" onClick={e => {
                const box = e.currentTarget.getBoundingClientRect();
                hearts(e.clientX || box.x + box.width / 2, e.clientY || box.y + box.height / 2);
              }}>好き</button>
              <span data-word>ให้มากๆๆ ขึ้นไป</span><span data-word>ทุกๆๆ วัน</span>
            </p>
            <p className="lt-hint">แตะ 好き ดูสิ</p>
          </div>
        </section>

        <section className="lt-scene" data-scene="life" data-seconds="7" data-tone="pink">
          <div className="lt-pin">
            <p className="lt-say">
              <span data-word>และจะใช้ชีวิตกับคุณ</span><br />
              <span data-word>ให้มีความสุขมากๆ นะ</span>
            </p>
          </div>
        </section>

        <section className="lt-end" data-scene="end" data-seconds="9">
          <p className="lt-ja" lang="ja"><span>さあ、</span><span>行こうか</span></p>
          <Image src={SAND.src} width={SAND.width} height={SAND.height} alt={SAND.alt} loading="eager" />
          <button onClick={again}>อ่านอีกครั้ง</button>
        </section>

        <section className="lt-bonus" data-scene="bonus" data-tone="purple">
          <h2>เพลงจบแล้ว<br />มาเล่นเกมกันอีกสักตานะ</h2>
          <LetterMatch key={round} shuffle={round > 0} />
        </section>
      </div>

      <div className="lt-controls" inert={stage !== "open"}>
        <button className="lt-disc" data-playing={playing} onClick={toggle}
          aria-label={`${playing ? "หยุดเพลง" : "เล่นเพลง"} ${SONG.title}`}><span>♪</span></button>
        <button className="lt-film" onClick={() => play(!film)}>{film ? "หยุดเลื่อน" : "เลื่อนให้"}</button>
      </div>
    </div>
  );
}
