import { SITE, SOCIALS } from "@/lib/data";
import Theme from "./Theme";
import Search from "./Search";

export default function Footer({ bare = false, thai=false }: { bare?: boolean; thai?:boolean }) {
  return (
    <footer className="endbar">
      <span>© {new Date().getFullYear()} {thai ? SITE.thaiName : SITE.fullName}</span>
      <nav aria-label="Links">
        {SOCIALS.filter(s => bare || s.name === "LinkedIn").map(s =>
          <a key={s.name} href={s.href} rel="me noreferrer">{s.name.toLowerCase()}</a>
        )}
        <a href="/atom.xml">rss</a>
        <a className="webring" href="https://webring.wonderful.software#jnx03.xyz" title="วงแหวนเว็บ"><img src="/assets/webring.svg" alt="วงแหวนเว็บ" width={20} height={20} /></a>
        <Theme thai={thai} />
        <Search thai={thai} />
      </nav>
    </footer>
  );
}
