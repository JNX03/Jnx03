import Image from "next/image";
import Link from "@/components/StaticLink";
import { PAPER } from "@/lib/data";
import { HIGHLIGHTS } from "@/lib/highlights";
import type { Work } from "@/lib/showcase";
import { WorkTitle } from "./ProjectList";
import SubPage from "./SubPage";

export default function WorkDetail({work,thai=false}: {work:Work;thai?:boolean}) {
  const demo = work.slug === "neuralia" ? "EtrBb8nzsfI" : work.slug === "syntaxia" ? "zJ4cAt7An84" : null;
  return <SubPage current="/works" detail thai={thai}>
    <article className="detail" data-tone={work.color}>
      <header style={{viewTransitionName: work.slug}}><WorkTitle work={work} detail /></header>
      {work.shot && <Image src={work.shot} alt={work.alt ?? ""} width={1200} height={600} priority />}
      <h2 id="about">{thai ? "เกี่ยวกับผลงาน" : "About"}</h2>
      <p>{work.desc}</p>
      {HIGHLIGHTS[work.slug] && <ul className="highlights">{HIGHLIGHTS[work.slug].map(([en,th]) => <li key={en}>{thai ? th : en}</li>)}</ul>}
      <p>{work.tags.join(" · ")}</p>
      {work.slug==="neuralia" && <div className="shots">
        <Image src="/assets/works/neuralia-two.jpg" width={960} height={540} alt="Neuralia · 2" />
        <Image src="/assets/works/neuralia-three.jpg" width={960} height={540} alt="Neuralia · 3" />
      </div>}
      {work.slug==="syntaxia" && <Image src="/assets/works/syntaxia-level.png" width={1470} height={926} alt="Syntaxia" />}
      <h2 id="links">{thai ? "ลิงก์" : "Links"}</h2>
      {demo && <p><a href={"https://youtu.be/"+demo}>{thai ? "ดูวิดีโอสาธิต" : "Watch the demo"} ↗</a></p>}
      {work.slug==="thaiflickkeyboard" && <p><a href={PAPER.href}>{thai ? "อ่านงานวิจัย" : "Read the paper"} ↗</a></p>}
      {work.href && <p><a href={work.href}>{work.href.includes("github.com") ? (thai ? "ซอร์สโค้ด" : "Source code") : (thai ? "เปิด " : "Visit ") + work.title} ↗</a></p>}
      <Link href={thai ? "/th/works" : "/works"}>{thai ? "ผลงานทั้งหมด" : "All work"} →</Link>
    </article>
  </SubPage>;
}
