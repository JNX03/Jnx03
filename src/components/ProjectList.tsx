import Image from "next/image";
import { thaiWorks } from "@/lib/thai";
import { showcase, type Work } from "@/lib/showcase";

export function WorkTitle({ work, detail = false }: { work: Work; detail?: boolean }) {
  const Heading = detail ? "h1" : "h3";
  return <>
    <div className="work-meta">
      <span>{work.badge}</span>
      <span>{work.year} · {work.tags[0]}</span>
    </div>
    <Heading>{work.title}</Heading>
    <p>{work.summary}</p>
  </>;
}

export function Tile({ work }: { work: Work }) {
  return (
    <a href={work.path} data-tone={work.color} className="work-tile"
      style={{viewTransitionName: work.slug}}>
      <WorkTitle work={work} />
      {work.shot && <Image src={work.shot} alt={work.alt ?? ""} width={1200} height={600}
        priority={work.slug === "dekport"} />}
    </a>
  );
}

export default function ProjectList({thai=false}: {thai?:boolean}) {
  const works = thai ? thaiWorks : showcase;
  return <>
    <div className="gallery">
      {works.slice(0,4).map(work => <Tile key={work.slug} work={work} />)}
    </div>
    <h2 className="caption">{thai ? "ผลงานอื่น ๆ" : "More projects"}</h2>
    <div className="gallery smaller">
      {works.slice(4).map(work => <Tile key={work.slug} work={work} />)}
    </div>
  </>;
}
