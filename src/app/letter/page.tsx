import type { Metadata } from "next";
import { Mali } from "next/font/google";
import Letter from "@/components/Letter";
import "./letter.css";

const hand = Mali({ subsets: ["thai", "latin"], weight: "600", display: "swap", variable: "--font-hand" });

const title = "ถึงคุณป๊อปปี้";

// Personal page: reachable by link only. It is left out of the nav, the
// sitemap and llms.txt, and asks crawlers not to index it or its photos.
export const metadata: Metadata = {
  title: { absolute: title },
  description: "มีจดหมายถึงคุณหนึ่งฉบับ",
  alternates: { canonical: "/letter" },
  robots: { index: false, follow: false, noimageindex: true, nocache: true },
  openGraph: { title, description: "มีจดหมายถึงคุณหนึ่งฉบับ", url: "/letter", type: "website", locale: "th_TH", images: [] },
  twitter: { card: "summary", title, description: "มีจดหมายถึงคุณหนึ่งฉบับ", images: [] },
};

export default function LetterPage() {
  return <Letter className={hand.variable} />;
}
