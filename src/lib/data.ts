export const SITE = {
  name: "JNX03",
  fullName: "Chawabhon Netisingha",
  thaiName: "ชวภณ เนติสิงหะ",
  nick: "Jean",
  role: "Creative developer",
  age: 18,
  base: "Chiang Mai, Thailand",
  url: "https://jnx03.xyz",
  email: "contact@jnx03.xyz",
  timezone: "Asia/Bangkok",
} as const;

export type Social = { name: string; handle: string; href: string };

export const SOCIALS: Social[] = [
  { name: "Email", handle: "contact@jnx03.xyz", href: "mailto:contact@jnx03.xyz" },
  { name: "GitHub", handle: "@JNX03", href: "https://github.com/JNX03" },
  {
    name: "LinkedIn",
    handle: "chawabhon-netisingha",
    href: "https://www.linkedin.com/in/chawabhon-netisingha/",
  },
  { name: "Instagram", handle: "@jxxn03z", href: "https://www.instagram.com/jxxn03z/" },
  { name: "YouTube", handle: "@Jnx03", href: "https://www.youtube.com/@Jnx03" },
  { name: "Kaggle", handle: "jxxn03x", href: "https://www.kaggle.com/jxxn03x" },
  { name: "Hugging Face", handle: "Jnx03", href: "https://huggingface.co/Jnx03" },
];

/** Home-page index. Also drives the sitemap. */
export const PAGES: { title: string; sub: string; href: string }[] = [
  { title: "Selected Works", sub: "Apps, research tools and projects in progress", href: "/works" },
  { title: "Recognition", sub: "Awards, competitions and camps across AI, robotics and software", href: "/awards" },
  { title: "Research", sub: "Ten published CVEs and a Zenodo paper", href: "/research" },
  { title: "Blog", sub: "Vlogs and longer write-ups from competitions, camps and Apple Park", href: "/blog" },
  { title: "About", sub: "The longer version, and a timeline", href: "/about" },
  { title: "Stack", sub: "What I actually build with", href: "/stack" },
  { title: "Contact", sub: "Email, and everywhere else I am", href: "/contact" },
  { title: "Activities", sub: "Teaching, speaking, hosting and student leadership", href: "/activities" },
  { title: "Play", sub: "Draw some dots and train a tiny neural network", href: "/play" },
];

export type Row = {
  title: string;
  sub: string;
  meta: string;
  href?: string;
};

export const EXPERIENCE: Row[] = [
  {
    title: "Dekport",
    sub: "Founder. Opportunity platform for Thai students",
    meta: "2024 - Now",
    href: "https://dekport.com",
  },
  {
    title: "Swift Student Challenge",
    sub: "Distinguished Winner, Apple. Project Neuralia",
    meta: "2025 - 2026",
    href: "/awards",
  },
  {
    title: "Security research",
    sub: "Ten published CVEs and disclosures",
    meta: "2026",
    href: "/research",
  },
  {
    title: "GCMinerva",
    sub: "FTC robotics. Build VingVis tooling",
    meta: "2023 - Now",
    href: "https://github.com/GCMinerva/VingVis",
  },
  {
    title: "The Prince Royal's College",
    sub: "Gifted Computer and Gifted Math",
    meta: "2014 - Now",
  },
];

export type Project = {
  title: string;
  desc: string;
  tags: string[];
  year: string;
  href?: string;
  /** Screenshot or illustration, relative to /public. */
  shot?: string;
  /** Alt text for `shot`. Required whenever `shot` is set. */
  alt?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "Neuralia",
    desc: "Swift Student Challenge 2026 Distinguished Winner. A SwiftUI adventure set in Chiang Mai. Students explore prompting and image classification, then train their own model.",
    tags: ["Swift", "AI", "WWDC26"],
    year: "2026",
    href: "https://github.com/JNX03/Neuralia",
    shot: "/assets/works/neuralia.webp",
    alt: "GitHub repository card for JNX03/Neuralia, the WWDC26 Swift Student Challenge Distinguished Winner submission",
  },
  {
    title: "Syntaxia",
    desc: "Swift Student Challenge 2025 Winner. A story-driven SwiftUI playground. Learn Python, Swift and AI to help Syntaxia rescue her classmate Yuki.",
    tags: ["Swift", "Education", "WWDC25"],
    year: "2025",
    href: "https://github.com/JNX03/Syntaxia",
    shot: "/assets/works/syntaxia.webp",
    alt: "GitHub repository card for JNX03/Syntaxia, the WWDC25 Swift Student Challenge winning submission",
  },
  {
    title: "Eibraille",
    desc: "AI-driven assistive technology for the visually impaired, translating between print and Braille. CMKL AI Innovator 1st Place.",
    tags: ["AI", "Assistive", "Computer vision"],
    year: "2024",
    shot: "/assets/works/eibraille-cmkl.webp",
    alt: "The Eibraille team receiving the CMKL AI Innovator Award 2024",
  },
  {
    title: "Dekport",
    desc: "A startup platform for Thai students. Portfolios, opportunities and a community, built and run end to end.",
    tags: ["Startup", "Web", "Education"],
    year: "2024 - Now",
    href: "https://dekport.com",
    shot: "/assets/works/dekport-home.webp",
    alt: "Screenshot of the DekPort.com homepage, an opportunity platform for Thai students",
  },
  {
    title: "VingVis",
    desc: "Visualization tooling for FTC robotics teams, built under GCMinerva and used across the season.",
    tags: ["Robotics", "Visualization", "FTC"],
    year: "Active",
    href: "https://github.com/GCMinerva/VingVis",
    shot: "/assets/works/vingvis-app.webp",
    alt: "VingVis landing page, an autonomous path builder for FTC robots",
  },
  {
    title: "ThaiFlickKeyboard",
    desc: "PadPim is a one-handed Thai keyboard for Android. Tap the center or flick in four directions to select a character. The layout draws on a corpus of over 354 million Thai characters.",
    tags: ["IME", "Thai", "Mobile"],
    year: "Active",
    href: "https://github.com/JNX03/ThaiFlickKeyboard",
    shot: "/assets/works/padpim-keyboard.webp",
    alt: "PadPim, the Thai flick keyboard, open on an Android phone",
  },
  {
    title: "Flowtake",
    desc: "A local-first screen recorder with automatic zoom and pan, cursor effects and timeline editing. Export to MP4 or WebM without uploading footage.",
    tags: ["Productivity", "Tooling"],
    year: "Active",
    href: "https://github.com/JNX03/Flowtake",
    shot: "/assets/works/flowtake-timeline.webp",
    alt: "Flowtake timeline editor",
  },
  {
    title: "ImaginativeLab",
    desc: "???",
    tags: ["Coming soon"],
    year: "Soon",
  },
];

export type Award = {
  title: string;
  place: string;
  sub: string;
  year: string;
  href?: string;
};

export const AWARDS: Award[] = [
  {
    title: "Swift Student Challenge 2026",
    place: "Distinguished Winner",
    sub: "Apple, for project Neuralia",
    year: "2026",
    href: "https://github.com/JNX03/Neuralia",
  },
  {
    title: "Swift Student Challenge 2025",
    place: "Winner",
    sub: "Apple, one of 350 worldwide, for Syntaxia",
    year: "2025",
    href: "https://github.com/JNX03/Syntaxia",
  },
  {
    title: "Fizmat AI Olympiad (FAIO) 2026",
    place: "Finalist",
    sub: "Team leader, 24th of 410 teams in qualifying, first from Thailand",
    year: "2026",
  },
  {
    title: "POSN Computer Olympiad",
    place: "Camp 1",
    sub: "Algorithms and competitive programming, Yupparaj Wittayalai centre",
    year: "2026",
  },
  {
    title: "CMKL AI Innovator Award 2024",
    place: "1st Place",
    sub: "CMKL University, for Eibraille",
    year: "2024",
  },
  {
    title: "MiT Moodeng AI Challenge",
    place: "Winner",
    sub: "MIT Media Lab, Track 3: AI for augmenting zoo keepers",
    year: "2025",
  },
  {
    title: "Asian Try Zero-G",
    place: "Participant",
    sub: "Proposing physics experiments for microgravity",
    year: "2025",
  },
  {
    title: "Thailand Innovation Awards",
    place: "Top 20 Finalist",
    sub: "National Innovation Agency",
    year: "2025",
  },
  {
    title: "National Software Contest",
    place: "National Round",
    sub: "NECTEC, Thailand's flagship software contest",
    year: "2025",
  },
  {
    title: "Intel AI Global Impact Festival",
    place: "Top 3 Finalist",
    sub: "Thailand national top three",
    year: "2025",
  },
  {
    title: "Thailand Cyber Talent 2025",
    place: "Top 10 Finalist",
    sub: "Individual school category, national final",
    year: "2025",
  },
  {
    title: "YUVAi Global Youth Challenge",
    place: "Finalist",
    sub: "India AI Global Impact Challenge",
    year: "2025",
  },
  {
    title: "FIRST Tech Challenge Thailand, Decode",
    place: "Inspire Award, 3rd",
    sub: "Team PRCGCMinerva Gen 3",
    year: "2025",
  },
  {
    title: "Kibo Robot Programming Challenge",
    place: "Present Award",
    sub: "JAXA, 6th edition, run from the ISS",
    year: "2024",
  },
  {
    title: "National Academic Test",
    place: "Bronze Medal",
    sub: "English, upper secondary level",
    year: "2024",
  },
  {
    title: "IYPT Thailand selection camp",
    place: "Participant",
    sub: "IPST online camp for the 37th International Young Physicists' Tournament",
    year: "2024",
  },
  {
    title: "Kamalasai AI and Technology Championship",
    place: "Honorary Mention",
    sub: "8th national edition",
    year: "2024",
  },
  {
    title: "โครงงานวิทยาศาสตร์ประยุกต์",
    place: "รางวัลเชิดชูเกียรติ",
    sub: "Applied science project, for Eibraille",
    year: "2024",
  },
  {
    title: "Asia Pacific ICT Alliance",
    place: "Merit",
    sub: "APICTA international ICT awards",
    year: "2023",
  },
  {
    title: "Thailand ICT Awards",
    place: "Merit",
    sub: "National qualifier for APICTA",
    year: "2023",
  },
  {
    title: "Outstanding Student",
    place: "Honoured",
    sub: "The Prince Royal's College",
    year: "2023",
  },
  {
    title: "Kamalasai AI Robotics Championship",
    place: "3rd Place",
    sub: "7th national edition",
    year: "2023",
  },
  {
    title: "PIM Robotics Playground",
    place: "Silver Medal",
    sub: "เหรียญเงิน",
    year: "2023",
  },
  {
    title: "FIRST LEGO League Thailand, Powerplay",
    place: "Quality Award",
    sub: "National",
    year: "2023",
  },
];

export const CVES = [
  "CVE-2026-1291",
  "CVE-2026-3581",
  "CVE-2026-4032",
  "CVE-2026-4087",
  "CVE-2026-4607",
  "CVE-2026-5694",
  "CVE-2026-34891",
  "CVE-2026-13378",
  "CVE-2026-13425",
  "CVE-2026-13440",
];

export type TimelineEntry = {
  year: string;
  title: string;
  desc: string;
};

export const TIMELINE: TimelineEntry[] = [
  {
    year: "2014",
    title: "Entered The Prince Royal's College",
    desc: "Started in the Gifted Computer and Gifted Math programme.",
  },
  {
    year: "2023",
    title: "Brighton, United Kingdom",
    desc: "Language studies at Brighton Language College, March to April.",
  },
  {
    year: "2023",
    title: "APICTA Merit, international",
    desc: "First recognition outside Thailand, at the Asia Pacific ICT Alliance awards.",
  },
  {
    year: "2024",
    title: "Founded Dekport and won CMKL 1st",
    desc: "Launched the startup, and took first place at the CMKL AI Innovator Award for Eibraille.",
  },
  {
    year: "2025",
    title: "Swift Student Challenge Winner",
    desc: "Selected among 350 winners worldwide for Syntaxia.",
  },
  {
    year: "2026",
    title: "Distinguished Winner, and now",
    desc: "Apple's top tier for Neuralia. Currently in M.6, looking at what comes after.",
  },
  {
    year: "2026",
    title: "Passing it on",
    desc: "Spoke at Today at Apple Iconsiam, was a teaching assistant at Swift Camp Chiang Mai and hosted Shipaton Chiang Mai with DekPort.",
  },
];

export type StackGroup = { group: string; items: string[] };

export const STACK: StackGroup[] = [
  { group: "Languages", items: ["Swift", "Python", "TypeScript", "Rust", "C++"] },
  { group: "AI", items: ["PyTorch", "TensorFlow", "Hugging Face", "scikit-learn"] },
  { group: "Web", items: ["Next.js", "React", "Tailwind CSS", "Node.js"] },
  { group: "Apple", items: ["SwiftUI", "Swift Playgrounds", "Xcode"] },
  { group: "Tooling", items: ["Linux", "Docker", "Git", "nginx"] },
];

export type Post = {
  slug: string;
  title: string;
  /** Used on the index, in search results and as the page description. */
  desc: string;
  /** ISO date, so the feed and sitemap can sort without re-parsing the label. */
  date: string;
  dateLabel: string;
  /** One line for the card. */
  short: string;
  image: string;
  th: { title: string; desc: string; dateLabel: string; short: string };
};

/** Newest first: the home page shows the first one. */
export const POSTS: Post[] = [
  {
    slug: "posn-camp",
    title: "Six years of exams to get into POSN computer camp",
    desc: "Two weeks at POSN Computer Olympiad camp 1 in Chiang Mai: C++ until midnight, a midterm with a power cut, and a buddy who traced my Drive upload.",
    date: "2026-12-29",
    dateLabel: "December 2026",
    short: "Two weeks of C++, one power cut, and a buddy who worked out who I was.",
    image: "/assets/blog/posn-camp/stage.webp",
    th: {
      title: "สอบ สอวน. มา 6 ปี กว่าจะได้เข้าค่ายคอมตอน ม.6",
      desc: "สองสัปดาห์ในค่าย 1 สอวน. คอมพิวเตอร์ ศูนย์โรงเรียนยุพราชวิทยาลัย เชียงใหม่ ทั้งเขียน C++ ถึงเที่ยงคืน สอบกลางค่ายที่ไฟดับ และบัดดี้ที่จับผมได้",
      dateLabel: "ธันวาคม 2569",
      short: "เขียน C++ สองสัปดาห์ ไฟดับกลางห้องสอบ แล้วก็โดนบัดดี้จับได้",
    },
  },
  {
    slug: "yuvai-india",
    title: "I went to India alone to compete in AI, and lost",
    desc: "The YUVAi 2026 final in New Delhi as a team of one: three slides, no sleep, five minutes on stage, and a walk around the India AI Impact Summit.",
    date: "2026-12-27",
    dateLabel: "December 2026",
    short: "The YUVAi 2026 final in New Delhi, as a team of one with no sleep.",
    image: "/assets/blog/yuvai-india/summit-gate.webp",
    th: {
      title: "เล่าประสบการณ์แข่งขัน YUVAi 2026 ที่ประเทศอินเดีย",
      desc: "ไปแข่ง AI รอบสุดท้ายที่นิวเดลีแบบทีมคนเดียว สไลด์สามหน้า ไม่ได้นอน ห้านาทีบนเวที แล้วเดินดูงาน India AI Impact Summit 2026",
      dateLabel: "ธันวาคม 2569",
      short: "รอบสุดท้ายที่นิวเดลี ทีมผมมี 1 คน แล้วก็ไม่ได้นอน",
    },
  },
  {
    slug: "apple-park",
    title: "Distinguished Winner experience at Apple Park",
    desc: "Three days at Apple Park as one of fifty Swift Student Challenge Distinguished Winners: meeting Tim Cook, the WWDC26 keynote, and a room full of Apple engineers.",
    date: "2026-06-09",
    dateLabel: "June 2026",
    short: "Three days at WWDC26, from meeting Tim Cook to talking with Apple engineers.",
    image: "/assets/blog/apple-park/tim-cook.webp",
    th: {
      title: "สามวันที่ Apple Park ในฐานะ Distinguished Winner",
      desc: "บันทึกจาก WWDC26 วันที่ 7–9 มิถุนายน 2569",
      dateLabel: "มิถุนายน 2569",
      short: "ตั้งแต่พบ Tim Cook ไปจนถึงการนำเสนอ Neuralia ให้ทีมวิศวกร Apple ฟังที่ WWDC26",
    },
  },
];

export const PAPER = {
  title: "Zenodo publication",
  doi: "10.5281/zenodo.19472287",
  href: "https://doi.org/10.5281/zenodo.19472287",
};
