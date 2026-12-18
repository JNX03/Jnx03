import Link from "@/components/StaticLink";
import type { ReactNode } from "react";
import Image from "next/image";
import Language from "./Language";
import { thaiPages } from "@/lib/thai";
import Contents from "./Contents";
import Footer from "./Footer";
import { SITE, PAGES } from "@/lib/data";

export default function SubPage({ current, children, detail = false, thai=false }: {
  current?: string; children: ReactNode; detail?: boolean; thai?:boolean;
}) {
  const pages = thai ? thaiPages : PAGES;
  const prefix = thai ? "/th" : "";
  const page = pages.find(p => p.href === prefix+current);
  const wide = !detail && current === "/works";
  return <div className="inner" lang={thai ? "th" : "en"}>
    <header className="mast">
      <Link href={prefix || "/"} className="brand">
        <Image src="/assets/profile-cutout.webp" width={40} height={46} alt="" />
        {thai ? SITE.thaiName : SITE.fullName}
      </Link>
      <nav aria-label="Primary">
        {["works","blog","contact"].map((path,i) =>
          <Link key={path} href={prefix+"/"+path} aria-current={current === "/"+path ? "page" : undefined}>
            {(thai ? ["ผลงาน","บทความ","ติดต่อ"] : ["work","writing","contact"])[i]}
          </Link>)}
        <Language />
      </nav>
    </header>
    <div className={wide ? "wide" : "reading"}>
      {!detail && <header className="title-block">
        <h1>{thai ? page?.title : current === "/works" ? "Work" : current === "/blog" ? "Writing" : page?.title}</h1>
        <p>{page?.sub}</p>
      </header>}
      {detail && <Contents />}
      {children}
      <nav className="more-pages" aria-label="Explore">
        {pages.filter(p => p.href !== prefix+current).map(p => <a href={p.href} key={p.href}>{p.title}</a>)}
      </nav>
      <Footer bare thai={thai} />
    </div>
  </div>;
}
