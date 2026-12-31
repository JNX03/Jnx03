"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { PAIRS } from "@/lib/letter";

// Fixed first deal so the server and browser agree; replays shuffle.
const FIRST = [0, 3, 5, 1, 4, 2, 3, 0, 2, 5, 1, 4];

/** Find the matching photos. Remounted by its parent to deal again. */
export default function LetterMatch({ shuffle }: { shuffle: boolean }) {
  const [deck] = useState(() => (shuffle ? FIRST.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]) : FIRST));
  const [found, setFound] = useState<number[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const done = found.length === PAIRS.length;

  useEffect(() => () => clearTimeout(timer.current), []);

  function flip(index: number) {
    if (found.includes(deck[index]) || open.includes(index)) return;
    clearTimeout(timer.current);
    // A third tap clears the last miss at once instead of being ignored.
    const next = open.length === 2 ? [index] : [...open, index];
    if (next.length === 2 && deck[next[0]] === deck[next[1]]) {
      setFound([...found, deck[index]]);
      setOpen([]);
      return;
    }
    setOpen(next);
    if (next.length === 2) timer.current = setTimeout(() => setOpen([]), 1100);
  }

  return (
    <div className={done ? "lt-match is-done" : "lt-match"}>
      <div className="lt-deck">
        {deck.map((id, i) => {
          const matched = found.includes(id);
          const up = matched || open.includes(i);
          return (
            <button key={i} className="lt-tile" data-up={up} data-matched={matched} onClick={() => flip(i)}
              aria-label={up ? PAIRS[id].alt : `การ์ดใบที่ ${i + 1}`}>
              <span className="lt-tile-back" aria-hidden="true">♥</span>
              <Image src={PAIRS[id].src} width={PAIRS[id].width} height={PAIRS[id].height} alt="" loading="eager" draggable={false} />
            </button>
          );
        })}
      </div>
      <p className="lt-hint" role="status">{done ? "ครบทุกคู่แล้ว เก่งมาก!" : `จับคู่รูปให้ครบ ${found.length}/${PAIRS.length}`}</p>
    </div>
  );
}
