import { notFound } from "next/navigation";
import WorkDetail from "@/components/WorkDetail";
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
  return <WorkDetail work={work} />;
}
