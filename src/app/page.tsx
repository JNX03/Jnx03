import Record from "@/components/Record";
import Image from "next/image";
import Clock from "@/components/Clock";
import Footer from "@/components/Footer";
import { Tile } from "@/components/ProjectList";
import { EXPERIENCE, PAGES, POSTS, SITE, SOCIALS } from "@/lib/data";
import { showcase } from "@/lib/showcase";

export default function Home() {
  const post = POSTS[0];
  return (
    <div className="home">
      <aside className="profile">
        <Image className="sticker" src="/assets/profile-cutout.webp" width={128} height={156} alt={SITE.nick} priority />
        <h1>{SITE.fullName}</h1>
        <p className="intro">
          I <a href="/works">build software</a>, do <a href="/research">research</a> and
          occasionally <a href="/blog">write</a> about it.
        </p>
        <Record />
        <h2 className="caption">Experience</h2>
        {EXPERIENCE.map(e => {
          const Tag = e.href ? "a" : "div";
          return <Tag className="line job" key={e.title} href={e.href}>
            <strong>{e.title}</strong><span>{e.meta}</span><small>{e.sub}</small>
          </Tag>;
        })}
        <h2 className="caption">Elsewhere</h2>
        {SOCIALS.map(s => <a className="line" href={s.href} key={s.name}>
          <strong>{s.name}</strong><span>{s.handle}</span>
        </a>)}
      </aside>
      <div className="feed">
        <section id="building">
          <h2 className="caption"><a href="/works">Building now</a></h2>
          <Tile work={showcase[0]} />
          <div className="pair"><Tile work={showcase[1]} /><Tile work={showcase[2]} /></div>
        </section>
        <section id="writing">
          <h2 className="caption"><a href="/blog">Writing</a></h2>
          <a className="latest" href={"/blog/"+post.slug}>
            <div><span className="caption">Latest · {post.dateLabel}</span>
              <h3>{post.title}</h3>
              <p>Three days at WWDC26, from meeting Tim Cook to talking with Apple engineers.</p>
            </div>
            <Image src="/assets/blog/apple-park/tim-cook.webp" width={250} height={156} alt="Meeting Tim Cook at Apple Park" />
          </a>
        </section>
        <section id="earlier">
          <h2 className="caption">More projects</h2>
          {showcase.slice(3).map(w => <a className="line" key={w.slug} href={w.path} data-tone={w.color}>
            <strong>{w.title}</strong><span>{w.summary}</span><em>{w.year}<i /></em>
            {w.shot && <Image width={300} height={180} src={w.shot} alt="" />}
          </a>)}
        </section>
        <section className="bio">
          <h2 className="caption"><a href="/about">About me</a></h2>
          <p>I’m a creative developer who builds a little of everything. My work spans AI, security research and accessibility, with design somewhere in the middle.</p>
          <p>I run <a href="https://dekport.com">Dekport</a> while finishing my final year at The Prince Royal’s College. Apple named me a <a href="https://github.com/JNX03/Neuralia">Distinguished Winner</a> of the Swift Student Challenge.</p>
          <p>When offline, I compete in FTC robotics and take photographs I never get around to sorting. As someone who reads far too many papers, I occasionally indulge in breaking things to see how they were built.</p>
        </section>
        <section id="explore">
          <h2 className="caption">Explore</h2>
          {PAGES.map(p => <a className="line" key={p.href} href={p.href}><strong>{p.title}</strong><span>{p.sub}</span></a>)}
          <div className="availability"><a href="/contact">Open for collaborations</a><span>Chiang Mai · <Clock /></span></div>
        </section>
        <Footer />
      </div>
    </div>
  );
}

