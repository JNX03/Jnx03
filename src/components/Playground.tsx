"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number; c: 0 | 1 };
const HIDDEN = 8;
const SIZE = 480;

const fresh = () => Array.from({ length: HIDDEN * 3 + HIDDEN + 1 }, () => Math.random() * 2 - 1);

// 2 inputs, 8 tanh neurons, 1 sigmoid output. Weights live in one flat array.
function forward(w: number[], x: number, y: number) {
  const h = Array.from({ length: HIDDEN }, (_, i) => Math.tanh(w[i*3]*x*3 + w[i*3+1]*y*3 + w[i*3+2]));
  const z = h.reduce((sum, v, i) => sum + v * w[HIDDEN*3 + i], w[HIDDEN*4]);
  return { h, out: 1 / (1 + Math.exp(-z)) };
}

function train(w: number[], p: Point, rate: number) {
  const { h, out } = forward(w, p.x, p.y);
  const error = out - p.c;
  h.forEach((v, i) => {
    const back = error * w[HIDDEN*3 + i] * (1 - v*v);
    w[HIDDEN*3 + i] -= rate * error * v;
    w[i*3] -= rate * back * p.x * 3;
    w[i*3+1] -= rate * back * p.y * 3;
    w[i*3+2] -= rate * back;
  });
  w[HIDDEN*4] -= rate * error;
}

function preset(kind: "ring" | "corners"): Point[] {
  return Array.from({ length: 80 }, (_, i) => {
    if (kind === "ring") {
      const c = (i % 2) as 0 | 1;
      const r = c ? .62 + Math.random()*.2 : Math.random()*.28;
      const a = Math.random() * Math.PI * 2;
      return { x: r*Math.cos(a), y: r*Math.sin(a), c };
    }
    const x = (Math.random()*.7 + .15) * (i % 2 ? 1 : -1);
    const y = (Math.random()*.7 + .15) * (i % 4 < 2 ? 1 : -1);
    return { x, y, c: x*y > 0 ? 1 : 0 };
  });
}

export default function Playground({ thai = false }: { thai?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const points = useRef<Point[]>([]);
  const weights = useRef<number[]>([]);
  const [color, setColor] = useState<0 | 1>(0);
  const [running, setRunning] = useState(false);
  const [score, setScore] = useState<number | null>(null);
  const t = (en: string, th: string) => thai ? th : en;

  function draw() {
    const ctx = canvas.current!.getContext("2d")!;
    const w = weights.current;
    ctx.clearRect(0, 0, SIZE, SIZE);
    for (let px = 0; px < SIZE; px += 12) for (let py = 0; py < SIZE; py += 12) {
      const { out } = forward(w, (px+6)/SIZE*2 - 1, (py+6)/SIZE*2 - 1);
      ctx.fillStyle = out > .5 ? `rgba(255,59,48,${(out-.5)*.9})` : `rgba(0,122,255,${(.5-out)*.9})`;
      ctx.fillRect(px, py, 12, 12);
    }
    for (const p of points.current) {
      ctx.beginPath();
      ctx.arc((p.x+1)*SIZE/2, (p.y+1)*SIZE/2, 7, 0, Math.PI*2);
      ctx.fillStyle = p.c ? "#ff3b30" : "#007aff";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "white";
      ctx.stroke();
    }
    const right = points.current.filter(p => (forward(w, p.x, p.y).out > .5 ? 1 : 0) === p.c).length;
    setScore(points.current.length ? Math.round(right / points.current.length * 100) : null);
  }

  useEffect(() => {
    weights.current = fresh();
    points.current = preset("ring");
    draw();
  }, []);

  useEffect(() => {
    if (!running) return;
    let frame = requestAnimationFrame(function step() {
      const all = points.current;
      if (all.length) for (let i = 0; i < 400; i++) train(weights.current, all[Math.random()*all.length|0], .03);
      draw();
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [running]);

  function load(next: Point[]) {
    points.current = next;
    weights.current = fresh();
    setRunning(false);
    draw();
  }

  return <section className="playground">
    <p>{t("Tap the board to add dots, then press Train and watch the network learn which colour goes where. It runs entirely in your browser.",
      "แตะบนกระดานเพื่อวางจุด แล้วกดฝึก ดูโครงข่ายเรียนรู้ว่าสีไหนอยู่ตรงไหน ทุกอย่างทำงานในเบราว์เซอร์ของคุณ")}</p>
    <div className="play-buttons">
      <button aria-pressed={color === 0} onClick={() => setColor(0)}>{t("Blue dot", "จุดน้ำเงิน")}</button>
      <button aria-pressed={color === 1} onClick={() => setColor(1)}>{t("Red dot", "จุดแดง")}</button>
      <button onClick={() => setRunning(!running)}>{running ? t("Pause", "หยุด") : t("Train", "ฝึก")}</button>
    </div>
    <canvas ref={canvas} width={SIZE} height={SIZE} role="img"
      aria-label={t("Dots and the area the network predicts for each colour", "จุดและบริเวณที่โครงข่ายทำนายของแต่ละสี")}
      onPointerDown={event => {
        const box = event.currentTarget.getBoundingClientRect();
        points.current.push({ x: (event.clientX-box.left)/box.width*2 - 1, y: (event.clientY-box.top)/box.height*2 - 1, c: color });
        draw();
      }} />
    <p aria-live="off">{score === null ? t("No dots yet", "ยังไม่มีจุด") : t(`Correct: ${score}%`, `ถูกต้อง ${score}%`)}</p>
    <div className="play-buttons">
      <button onClick={() => load(preset("ring"))}>{t("Ring", "วงแหวน")}</button>
      <button onClick={() => load(preset("corners"))}>{t("Four corners", "สี่มุม")}</button>
      <button onClick={() => load([])}>{t("Clear", "ล้าง")}</button>
    </div>
  </section>;
}
