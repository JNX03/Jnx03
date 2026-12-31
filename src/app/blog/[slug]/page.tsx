import { notFound } from "next/navigation";
import Vlog from "@/components/Vlog";
import { POSTS } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { VLOGS } from "@/lib/vlogs";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return VLOGS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug) ?? notFound();
  const meta = pageMeta({ title: post.title, description: post.desc, path: `/blog/${slug}` });
  return { ...meta, openGraph: { ...meta.openGraph, images: [post.image] } };
}

export default async function VlogPage({ params }: Props) {
  const { slug } = await params;
  return <Vlog vlog={VLOGS.find((v) => v.slug === slug) ?? notFound()} />;
}
