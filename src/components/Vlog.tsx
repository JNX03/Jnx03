import Image from "next/image";
import Link from "@/components/StaticLink";
import SubPage from "@/components/SubPage";
import JsonLd from "@/components/JsonLd";
import { POSTS, SITE } from "@/lib/data";
import { breadcrumbs } from "@/lib/seo";
import type { Vlog as VlogData } from "@/lib/vlogs";

const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function Vlog({ vlog, thai = false }: { vlog: VlogData; thai?: boolean }) {
  const lang = thai ? "th" : "en";
  const post = POSTS.find((p) => p.slug === vlog.slug)!;
  const title = thai ? post.th.title : post.title;
  const desc = thai ? post.th.desc : post.desc;
  const path = `${thai ? "/th" : ""}/blog/${vlog.slug}`;
  const url = SITE.url + path;
  const watch = `https://www.youtube.com/watch?v=${vlog.youtube}`;
  const image = SITE.url + post.image;

  const article = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description: desc,
    datePublished: post.date,
    dateModified: post.date,
    url,
    mainEntityOfPage: url,
    inLanguage: lang,
    author: { "@id": `${SITE.url}#person` },
    publisher: { "@id": `${SITE.url}#person` },
    image,
    video: {
      "@type": "VideoObject",
      name: title,
      description: desc,
      thumbnailUrl: image,
      uploadDate: `${post.date}T00:00:00+07:00`,
      duration: vlog.duration,
      inLanguage: "th",
      url: watch,
      embedUrl: `https://www.youtube.com/embed/${vlog.youtube}`,
    },
  };

  return (
    <SubPage current="/blog" detail thai={thai}>
      <article className="stack-sm">
        <header className="card post-head">
          <h1>{title}</h1>
          <p className="post-meta">{vlog.meta[lang]}</p>
        </header>

        <div className="card card-flush">
          <div className="video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${vlog.youtube}`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </div>

        <div className="card card-prose">
          {vlog.intro[lang].map((p) => <p key={p}>{p}</p>)}
          {!thai && <p className="post-meta">The video is in Thai. This is the short version in English.</p>}
        </div>

        {vlog.sections.map((section) => (
          <div className="stack-sm" key={section.at}>
            <section className="card post-day">
              <h2>{section[lang].title}</h2>
              {section[lang].text.map((p) => <p key={p}>{p}</p>)}
              <p>
                <a className="tu" href={`${watch}&t=${section.at}s`} target="_blank" rel="noreferrer">
                  {thai ? "ดูช่วงนี้ในคลิป" : "Watch this part"} · {clock(section.at)} ↗
                </a>
              </p>
            </section>
            {section.shots && (
              <div className="shots">
                {section.shots.map((shot) => (
                  <figure className="shot" key={shot.name}>
                    <Image src={`/assets/blog/${vlog.slug}/${shot.name}.webp`} alt="" width={1200} height={675} />
                    <figcaption>{shot[lang]}</figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        ))}

        <div className="card card-cta">
          <Link href={thai ? "/th/blog" : "/blog"}>{thai ? "กลับไปหน้าบทความ" : "Back to Writing"}</Link>
        </div>
      </article>
      <JsonLd data={[breadcrumbs(title, path), article]} />
    </SubPage>
  );
}
