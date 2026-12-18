"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export default function Sticker() {
  const ref = useRef<HTMLButtonElement>(null);
  const drag = useRef({x:0, y:0, startX:0, startY:0, moved:false, velocity:0});

  useEffect(() => {
    const sticker = ref.current!;
    const profile = sticker.closest("aside")!;
    const resize = () => {
      profile.style.setProperty("--offset", Math.min(48, window.innerHeight - profile.offsetHeight - 24) + "px");
    };
    const observer = new ResizeObserver(resize);
    observer.observe(profile);
    window.addEventListener("resize", resize);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  function reset() {
    drag.current.x = drag.current.y = 0;
    ref.current!.style.translate = "";
    ref.current!.style.rotate = "";
  }

  return <button ref={ref} className="sticker" aria-label="Drag Jean’s sticker. Click to reset."
    onPointerDown={event => {
      if (event.button !== 0 || !event.isPrimary) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      const d = drag.current;
      d.moved = false;
      d.velocity = 0;
      d.startX = event.clientX - d.x;
      d.startY = event.clientY - d.y;
    }}
    onPointerMove={event => {
      const button = event.currentTarget;
      if (!button.hasPointerCapture(event.pointerId)) return;
      const d = drag.current;
      if (Math.hypot(event.clientX-d.startX-d.x,event.clientY-d.startY-d.y) > 2) d.moved = true;
      d.velocity = .6 * d.velocity + .4 * (event.clientX - d.startX - d.x);
      d.x = event.clientX - d.startX;
      d.y = event.clientY - d.startY;
      button.style.translate = d.x + "px " + d.y + "px";
      button.style.rotate = (-6 + Math.max(-16,Math.min(16,d.velocity * .9))) + "deg";
    }}
    onPointerUp={event => {
      event.currentTarget.style.rotate = (-6 + Math.max(-10, Math.min(10, drag.current.velocity * .5))) + "deg";
      const box = event.currentTarget.getBoundingClientRect();
      if (box.right < 40 || box.left > innerWidth - 40 || box.bottom < 40 || box.top > innerHeight - 40) reset();
    }}
    onPointerCancel={reset}
    onClick={event => {
      const d = drag.current;
      if (!event.detail || !d.moved) reset();
    }}>
    <Image src="/assets/profile-cutout.webp" width={160} height={160} alt="" draggable={false} priority />
  </button>;
}
