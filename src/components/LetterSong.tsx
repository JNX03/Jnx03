"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { SONG } from "@/lib/letter";

const HOST = "https://www.youtube-nocookie.com";

/** Song state shared by the visible player and the floating record button. */
export function useSong(onSong: (time?: number, state?: number) => void) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const report = useEffectEvent(onSong);

  useEffect(() => {
    function hear(event: MessageEvent) {
      if (event.origin !== HOST || event.source !== frame.current?.contentWindow || typeof event.data !== "string") return;
      try {
        const info = JSON.parse(event.data)?.info;
        const state = typeof info?.playerState === "number" ? info.playerState : undefined;
        const time = typeof info?.currentTime === "number" ? info.currentTime : undefined;
        if (state !== undefined) setPlaying(state === 1 || state === 3);
        if (state !== undefined || time !== undefined) report(time, state);
      } catch {}
    }
    addEventListener("message", hear);
    return () => removeEventListener("message", hear);
  }, []);

  const send = (message: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(message), HOST);
  return {
    frame,
    playing,
    listen: () => send({ event: "listening", id: 1, channel: "widget" }),
    toggle: () => send({ event: "command", func: playing ? "pauseVideo" : "playVideo", args: [] }),
  };
}

export function SongPlayer({ frame, onReady, started }: {
  frame: React.Ref<HTMLIFrameElement>; onReady: () => void; started: boolean;
}) {
  return (
    <div className="lt-song">
      {started && <iframe ref={frame} title={`${SONG.title} — ${SONG.artist}`} onLoad={onReady}
        src={`${HOST}/embed/${SONG.id}?autoplay=1&enablejsapi=1&playsinline=1&rel=0`}
        allow="autoplay; encrypted-media; picture-in-picture" />}
    </div>
  );
}
