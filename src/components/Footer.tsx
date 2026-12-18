import { SITE, SOCIALS } from "@/lib/data";
import Theme from "./Theme";
import Search from "./Search";

export default function Footer({ bare = false }: { bare?: boolean }) {
  return (
    <footer className="endbar">
      <span>© {new Date().getFullYear()} {SITE.fullName}</span>
      <nav aria-label="Links">
        {SOCIALS.filter(s => bare || s.name === "LinkedIn").map(s =>
          <a key={s.name} href={s.href} rel="me noreferrer">{s.name.toLowerCase()}</a>
        )}
        <a href="/atom.xml">rss</a>
        <Theme />
        <Search />
      </nav>
    </footer>
  );
}
