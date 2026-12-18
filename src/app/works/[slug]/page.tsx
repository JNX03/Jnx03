import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import SubPage from "@/components/SubPage";
import { WorkTitle } from "@/components/ProjectList";
import { showcase } from "@/lib/showcase";
import { pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return showcase.map(({slug}) => ({slug}));
}

async function findWork({params}: Props) {
  const {slug} = await params;
  return showcase.find(w => w.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const work = await findWork(props);
  return pageMeta({title: work.title, description: work.desc, path: work.path});
}

export default async function Detail(props: Props) {
  const work = await findWork(props);
  return <SubPage current="/works" detail>
    <article className="detail" data-tone={work.color}>
      <header style={{viewTransitionName: work.slug}}><WorkTitle work={work} detail /></header>
      {work.shot && <Image src={work.shot} alt={work.alt ?? ""} width={1200} height={600} priority />}
      <h2 id="about">About</h2>
      <p>{work.desc}</p>
      <p>{work.tags.join(" · ")}</p>
      <h2 id="links">Links</h2>
      {work.href && <p><a href={work.href}>{work.href.includes("github.com") ? "Source code" : "Visit " + work.title} ↗</a></p>}
      <Link href="/works">All work →</Link>
    </article>
  </SubPage>;
}

