import type { Metadata, Viewport } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import EasterEgg from "@/components/EasterEgg";
import { AWARDS, SITE, SOCIALS } from "@/lib/data";
import "./globals.css";


const thai = Noto_Sans_Thai({
  subsets: ["thai"],
  display: "swap",
  variable: "--font-thai",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.fullName} — ${SITE.name}`,
    template: `%s — ${SITE.name}`,
  },
  description: `${SITE.role} from ${SITE.base}. AI, security, accessibility and design. Founder of Dekport, Apple Swift Student Challenge Distinguished Winner.`,
  keywords: [
    "JNX03",
    "Chawabhon Netisingha",
    "Jean",
    "Dekport",
    "Swift Student Challenge",
    "Neuralia",
    "Syntaxia",
    "Eibraille",
  ],
  authors: [{ name: SITE.fullName, url: SITE.url }],
  creator: SITE.fullName,
  alternates: {
    canonical: "/",
    types: { "application/atom+xml": "/atom.xml" },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    url: SITE.url,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fcfcfc",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE.url}#person`,
  name: SITE.fullName,
  alternateName: [SITE.name, SITE.nick, SITE.thaiName],
  url: SITE.url,
  email: SITE.email,
  jobTitle: SITE.role,
  nationality: "Thai",
  address: { "@type": "PostalAddress", addressLocality: SITE.base, addressCountry: "TH" },
  alumniOf: { "@type": "EducationalOrganization", name: "The Prince Royal's College" },
  worksFor: { "@type": "Organization", name: "Dekport", url: "https://dekport.com" },
  knowsAbout: [
    "Artificial intelligence",
    "Machine learning",
    "Security research",
    "Accessibility",
    "Swift",
    "Robotics",
  ],
  award: AWARDS.slice(0, 6).map((a) => `${a.title} — ${a.place}`),
  sameAs: SOCIALS.filter((s) => s.href.startsWith("http")).map((s) => s.href),
};

const website = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}#website`,
  url: SITE.url,
  name: `${SITE.fullName} — ${SITE.name}`,
  inLanguage: "en",
  publisher: { "@id": `${SITE.url}#person` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={thai.variable}>
      <head>
        <link rel="preload" href="/fonts/allo.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: `
          let mode = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
          try { mode = localStorage.getItem('theme') || mode } catch {}
          const root = document.documentElement;
          root.dataset.theme = mode;
          if (location.pathname === '/th' || location.pathname.startsWith('/th/')) root.lang = 'th';
          if (['/', '/th'].includes(location.pathname) && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
            const requested = new URLSearchParams(location.search).get('entrance');
            const navigation = performance.getEntriesByType('navigation')[0];
            const returning = navigation?.type === 'back_forward' || document.referrer.startsWith(location.origin + '/');
            if (requested !== 'off' && (requested || (!returning && innerWidth > 860 && innerHeight > 560))) {
              let entrance = 'cannonball';
              try {
                if (sessionStorage.getItem('visited')) entrance = 'quick';
                if (!requested) sessionStorage.setItem('visited', '1');
              } catch {}
              root.dataset.entrance = requested || entrance;
              setTimeout(() => delete root.dataset.entrance, 2500);
            }
          }
        ` }} />
      </head>
      <body>

        <main>{children}</main>
        <EasterEgg />
        <JsonLd data={[person, website]} />
      </body>
    </html>
  );
}
