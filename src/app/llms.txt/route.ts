import { ACTIVITIES } from "@/lib/activities";
import { CVE_INFO } from "@/lib/cves";
import { AWARDS, CVES, PAGES, PAPER, PROJECTS, SITE, SOCIALS } from "@/lib/data";

export const dynamic = "force-static";

// Plain-text summary for AI assistants, built from the same data as the pages.
export function GET() {
  const text = `# ${SITE.fullName} (${SITE.name})

> ${SITE.fullName} (${SITE.thaiName}), known as ${SITE.nick}, is a developer from ${SITE.base} working on AI, security research and accessibility, and the founder of DekPort.

## Pages
${PAGES.map(p => `- [${p.title}](${SITE.url}${p.href}): ${p.sub}`).join("\n")}
- [ภาษาไทย](${SITE.url}/th): Thai version of the site

## Projects
${PROJECTS.filter(p => p.desc !== "???").map(p => `- ${p.title}: ${p.desc}${p.href ? ` ${p.href}` : ""}`).join("\n")}

## Recognition
${AWARDS.map(a => `- ${a.year} ${a.title}: ${a.place} (${a.sub})`).join("\n")}

## Activities
${ACTIVITIES.map(a => `- ${a.date} ${a.en.title}: ${a.en.text}`).join("\n")}

## Research
- ${PAPER.title}: ${PAPER.href}
${CVES.map(id => `- ${id} (${CVE_INFO[id].product}, ${CVE_INFO[id].issue}, CVSS ${CVE_INFO[id].score}): https://www.cve.org/CVERecord?id=${id}`).join("\n")}

## Contact
${SOCIALS.map(s => `- ${s.name}: ${s.href}`).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
