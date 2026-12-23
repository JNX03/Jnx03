import Image from "next/image";
import { ACTIVITIES } from "@/lib/activities";

export default function Activities({ thai = false }: { thai?: boolean }) {
  const lang = thai ? "th" : "en";
  return <>
    {ACTIVITIES.map(a => <section className="card card-prose" key={a.id} id={a.id}>
      <p className="caption">{a.date}</p>
      <h2 className="ft">{a[lang].title}</h2>
      <p>{a[lang].text}</p>
      {a.href && <p><a className="tu" href={a.href}>{a.href.replace("https://", "").replace(/\/$/, "")} ↗</a></p>}
      <div className="activity-photos">
        {a.photos.map(p => <Image key={p.name} src={`/assets/activities/${p.name}.webp`} width={p.width} height={p.height} alt={p[lang]} />)}
      </div>
    </section>)}
  </>;
}
