import Link from "@/components/StaticLink";
import Experience from "@/components/Experience";
import Entrance from "@/components/Entrance";
import Latest from "@/components/Latest";
import Sticker from "@/components/Sticker";
import Record from "@/components/Record";
import Image from "next/image";
import Clock from "@/components/Clock";
import Footer from "@/components/Footer";
import { Tile } from "@/components/ProjectList";
import { PAGES, SITE, SOCIALS } from "@/lib/data";
import { showcase } from "@/lib/showcase";

import Language from "./Language";
import { thaiPages, thaiWorks } from "@/lib/thai";

export function Portfolio({thai=false}: {thai?:boolean}) {
  const works = thai ? thaiWorks : showcase;
  const prefix = thai ? "/th" : "";

  return (
    <div className="home" lang={thai ? "th" : "en"}>
      <Entrance />
      <header className="mast home-nav">
        <nav aria-label="Primary">
          {["works","blog","contact"].map((path,i) =>
            <Link key={path} href={prefix+"/"+path}>{(thai ? ["ผลงาน","บทความ","ติดต่อ"] : ["work","writing","contact"])[i]}</Link>)}
          <Language />
        </nav>
      </header>
      <aside className="profile">
        <Sticker />
        <h1>{thai ? SITE.thaiName : SITE.fullName}</h1>
        {thai ? <p className="intro">ผมชอบ <Link href="/th/works">สร้างซอฟต์แวร์</Link> ทำ <Link href="/th/research">วิจัย</Link> และ <Link href="/th/blog">เขียน</Link> เล่าสิ่งที่ได้เรียนรู้</p> : <p className="intro">
          I <Link href="/works">build software</Link>, do <a href="/research">research</a> and
          occasionally <a href="/blog">write</a> about it.
        </p>}
        <Record thai={thai} />
        <h2 className="caption">{thai ? "ประสบการณ์" : "Experience"}</h2>
        <Experience thai={thai} />
        <h2 className="caption">{thai ? "ช่องทางอื่น ๆ" : "Elsewhere"}</h2>
        {SOCIALS.map(s => <a className="line" href={s.href} key={s.name}>
          <strong>{s.name}</strong><span>{s.handle}</span>
        </a>)}
      </aside>
      <div className="feed">
        <section id="building">
          <h2 className="caption"><Link href={prefix+"/works"}>{thai ? "ผลงานเด่น" : "Building now"}</Link></h2>
          <Tile work={works[0]} />
          <div className="pair"><Tile work={works[1]} /><Tile work={works[2]} /></div>
        </section>
        <section id="writing">
          <h2 className="caption"><a href={prefix+"/blog"}>{thai ? "บทความ" : "Writing"}</a></h2>
          <Latest thai={thai} />
        </section>
        <section id="earlier">
          <h2 className="caption">{thai ? "ผลงานอื่น ๆ" : "More projects"}</h2>
          {works.slice(3).map(w => <a className="line" key={w.slug} href={w.path} data-tone={w.color}>
            <strong>{w.title}</strong><span>{w.summary}</span><em>{w.year}<i /></em>
            {w.shot && <Image width={300} height={180} src={w.shot} alt="" />}
          </a>)}
        </section>
        {thai ? <section className="bio">
          <h2 className="caption"><Link href="/th/about">เกี่ยวกับผม</Link></h2>
          <p>ผมชื่อจีน เป็นนักพัฒนาจากเชียงใหม่ สนใจ AI ความปลอดภัย การออกแบบ และการทำให้ทุกคนใช้เทคโนโลยีได้</p>
          <p>ผมดูแล <a href="https://dekport.com">Dekport</a> ไปพร้อมกับเรียนชั้น ม.6 ที่โรงเรียนปรินส์รอยแยลส์วิทยาลัย ปี 2026 ผมได้รับรางวัล <Link href="/th/works/neuralia">Distinguished Winner</Link> จาก Apple ในโครงการ Swift Student Challenge</p>
          <p>นอกเวลาเขียนโค้ด ผมแข่งหุ่นยนต์ FTC ถ่ายรูปจนจัดอัลบั้มไม่ทัน และชอบอ่านงานวิจัยแล้วลองแกะดูว่าของที่สนใจทำงานอย่างไร</p>
        </section> : <section className="bio">
          <h2 className="caption"><a href="/about">About me</a></h2>
          <p>I’m a creative developer who builds a little of everything. My work spans AI, security research and accessibility, with design somewhere in the middle.</p>
          <p>I run <a className="mention" href="https://dekport.com">Dekport<span aria-hidden="true">Dekport<Image src="/assets/works/dekport-home.webp" alt="" width={240} height={120} /></span></a> while finishing my final year at The Prince Royal’s College. Apple named me a <a className="mention" href="https://github.com/JNX03/Neuralia">Distinguished Winner<span aria-hidden="true">Neuralia<Image src="/assets/works/neuralia-chapter.jpg" alt="" width={240} height={135} /></span></a> of the Swift Student Challenge.</p>
          <p>When offline, I compete in FTC robotics and take photographs I never get around to sorting. As someone who reads far too many papers, I occasionally indulge in breaking things to see how they were built.</p>
        </section>}
        <section id="explore">
          <h2 className="caption">{thai ? "สำรวจ" : "Explore"}</h2>
          {(thai ? thaiPages : PAGES).map(p => <a className="line" key={p.href} href={p.href}><strong>{p.title}</strong><span>{p.sub}</span></a>)}
          <div className="availability"><a href={prefix+"/contact"}>{thai ? "ยินดีร่วมงานด้วยครับ" : "Open for collaborations"}</a><span>{thai ? "เชียงใหม่" : "Chiang Mai"} · <Clock /></span></div>
        </section>
        <Footer thai={thai} />
      </div>
    </div>
  );
}
