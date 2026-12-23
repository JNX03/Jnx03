"use client";

import Image from "next/image";
import { useState } from "react";
import { CVES, EXPERIENCE } from "@/lib/data";

const entries = [
  ["Dekport", "ผู้ก่อตั้งแพลตฟอร์มรวมโอกาสสำหรับนักเรียนไทย", "2024 – ปัจจุบัน"],
  ["Swift Student Challenge", "รางวัล Distinguished Winner จากผลงาน Neuralia", "2025 – 2026"],
  ["งานวิจัยความปลอดภัย", "เผยแพร่ข้อมูลช่องโหว่ 10 รายการ", "2026"],
  ["GCMinerva", "พัฒนา VingVis สำหรับการแข่งขันหุ่นยนต์ FTC", "2023 – ปัจจุบัน"],
  ["โรงเรียนปรินส์รอยแยลส์วิทยาลัย", "โครงการ Gifted Computer และ Gifted Math", "2014 – ปัจจุบัน"],
];

const photos = [
  ["/assets/works/dekport-home.webp"],
  ["/assets/blog/apple-park/tim-cook.webp", "/assets/works/neuralia-chapter.jpg", "/assets/works/syntaxia-level.png", "/assets/blog/apple-park/group-photo.webp"],
  [],
  ["/assets/works/vingvis-app.webp"],
];
const names = ["WWDC26 · Apple Park", "Neuralia · 2026", "Syntaxia · 2025", "WWDC26 · Distinguished Winners"];

export default function Experience({thai}: {thai:boolean}) {
  const [active,setActive] = useState<number | null>(null);
  const [slide,setSlide] = useState(0);
  function show(i:number) {
    if (i !== active) setSlide(0);
    setActive(i);
  }

  return <div className="jobs" onKeyDown={event => {
    if (event.key === "Escape") setActive(null);
  }}>
    {EXPERIENCE.map((job,i) => {
      const [title,sub,date] = thai ? entries[i] : [job.title,job.sub,job.meta];
      const href = thai && job.href?.startsWith("/") ? "/th"+job.href : job.href;
      const content = <><strong>{title}</strong><span>{date}</span><small>{sub}</small></>;
      if (!href) return <div className="line job" key={title}>{content}</div>;
      const open = active === i;
      const security = i === 2;
      const count = security ? CVES.length : photos[i].length;
      return <div className="job-wrap" key={title}
        onPointerEnter={event => { if (event.pointerType === "mouse") show(i); }}
        onPointerLeave={event => { if (event.pointerType === "mouse") setActive(null); }}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setActive(null); }}>
        <a className="line job" href={href} onFocus={event => {
          if (event.target.matches(":focus-visible")) show(i);
        }}>{content}</a>
        <button className="peek-toggle" aria-expanded={open}
          aria-label={(thai ? "ดูตัวอย่าง " : "Preview ")+title}
          onClick={() => {
            if (open) setActive(null);
            else show(i);
          }}>{open ? "×" : "+"}</button>
        {open && <div className="job-pop">
          <div className={security ? "preview terminal" : "preview"}>
            {security ? <a key={slide} href={"https://www.cve.org/CVERecord?id="+CVES[slide]}>
              <code>$ disclosures --published</code>
              <b>{CVES[slide]}</b>
              <code>{thai ? "เปิดระเบียน CVE" : "Open CVE record"} ↗</code>
            </a> : <a href={i === 1 ? (thai ? "/th" : "")+"/blog/apple-park" : href}>
              <Image key={slide} src={photos[i][slide]} alt={i===1 ? names[slide] : title} width={300} height={182} />
            </a>}
            <div><strong aria-live="polite">{security ? (slide+1)+" / "+count : i===1 ? names[slide] : title}</strong>
              {count > 1 && <button onClick={() => setSlide((slide+1)%count)}>{thai ? "ถัดไป" : "Next"} →</button>}
            </div>
          </div>
        </div>}
      </div>;
    })}
  </div>;
}
