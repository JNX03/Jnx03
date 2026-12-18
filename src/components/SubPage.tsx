import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import Contents from "./Contents";
import Footer from "./Footer";
import { SITE, PAGES } from "@/lib/data";

export default function SubPage({ current, children, detail = false }: {
  current?: string; children: ReactNode; detail?: boolean;
}) {
  const page = PAGES.find(p => p.href === current);
  const wide = !detail && current === "/works";
  return <div className="inner">
    <header className="mast">
      <Link href="/" className="brand">
        <Image src="/assets/profile-cutout.webp" width={40} height={46} alt="" />
        {SITE.fullName}
      </Link>
      <nav aria-label="Primary">
        {["works","blog","contact"].map((path,i) =>
          <Link key={path} href={"/"+path} aria-current={current === "/"+path ? "page" : undefined}>
            {["work","writing","contact"][i]}
          </Link>)}
      </nav>
    </header>
    <div className={wide ? "wide" : "reading"}>
      {!detail && <header className="title-block">
        <h1>{current === "/works" ? "Work" : current === "/blog" ? "Writing" : page?.title}</h1>
        <p>{page?.sub}</p>
      </header>}
      {detail && <Contents />}
      {children}
      <nav className="more-pages" aria-label="Explore">
        {PAGES.filter(p => p.href !== current).map(p => <a href={p.href} key={p.href}>{p.title}</a>)}
      </nav>
      <Footer bare />
    </div>
  </div>;
}



