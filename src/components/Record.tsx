"use client";

import { useRef, useState } from "react";

const video = "HPZQQFmPoGs";

export default function Record({thai=false}: {thai?:boolean}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return <>
    <div className="turntable">
      <button className="record-button" aria-label="Play 彼方 by FictionJunction" onClick={() => {
        setOpen(true);
        dialog.current?.showModal();
      }}>
        <span className="caption">{thai ? "เพลงที่ฟังบ่อย" : "On repeat"}</span>
        <strong lang="ja">彼方</strong>
        FictionJunction
        <span className="vinyl" aria-hidden="true"><span>★ SIDE A ★</span></span>
      </button>
      <span className="notes" aria-hidden="true"><i>♪</i><i>♫</i><i>♪</i></span>
    </div>
    <dialog ref={dialog} className="player" aria-label="Music video" onClose={() => setOpen(false)}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
      {open && <iframe title="FictionJunction 「彼方」 Music Video — Anime ver."
        src={`https://www.youtube-nocookie.com/embed/${video}?autoplay=1`}
        allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      <div>
        <a href={"https://www.youtube.com/watch?v="+video} target="_blank" rel="noreferrer">{thai ? "ดูบน YouTube" : "Watch on YouTube"} ↗</a>
        <button onClick={() => dialog.current?.close()}>{thai ? "ปิด" : "Close"}</button>
      </div>
    </dialog>
  </>;
}
