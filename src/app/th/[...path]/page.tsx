import Link from "@/components/StaticLink";
import Image from "next/image";
import { notFound } from "next/navigation";
import { AWARDS, CVES, PAPER, POSTS, SITE, SOCIALS, STACK, TIMELINE } from "@/lib/data";
import { thaiPages, thaiWorks } from "@/lib/thai";
import { ItemList } from "@/components/ListPage";
import { AllPosts } from "@/components/Latest";
import Vlog from "@/components/Vlog";
import ProjectList from "@/components/ProjectList";
import WorkDetail from "@/components/WorkDetail";
import SubPage from "@/components/SubPage";
import AboutMore from "@/components/AboutMore";
import Playground from "@/components/Playground";
import Activities from "@/components/Activities";
import { CVE_INFO } from "@/lib/cves";
import { VLOGS } from "@/lib/vlogs";

const article = {href:"/th/blog/apple-park",title:"สามวันที่ Apple Park ในฐานะ Distinguished Winner",sub:"บันทึกจาก WWDC26 วันที่ 7–9 มิถุนายน 2569"};
const vlogRoutes = VLOGS.map(({slug}) => {
  const post = POSTS.find(p => p.slug === slug)!;
  return {href:"/th/blog/"+slug,title:post.th.title,sub:post.th.desc,image:post.image};
});
const routes: {href:string;title:string;sub:string;image?:string}[] = [...thaiPages,article,...vlogRoutes,...thaiWorks.map(w => ({href:w.path,title:w.title,sub:w.desc}))];
type Props = {params: Promise<{path:string[]}>};

export function generateStaticParams() {
  return routes.map(route => ({path:route.href.slice(4).split("/")}));
}

export async function generateMetadata({params}:Props) {
  const path = "/"+(await params).path.join("/");
  const page = routes.find(r => r.href === "/th"+path) ?? notFound();
  return {
    title:page.title,description:page.sub,
    alternates:{canonical:page.href,languages:{en:path,th:page.href,"x-default":path}},
    openGraph:{title:page.title,description:page.sub,locale:"th_TH",url:page.href,...(page.image ? {images:[page.image]} : {})},
  };
}

const recognition = [
  "Distinguished Winner จากผลงาน Neuralia","หนึ่งในผู้ชนะ 350 คนทั่วโลกจากผลงาน Syntaxia",
  "หัวหน้าทีม อันดับ 24 จาก 410 ทีมในรอบคัดเลือก และอันดับ 1 ของทีมไทย",
  "ค่าย 1 ด้านอัลกอริทึมและการเขียนโปรแกรมแข่งขัน ศูนย์ยุพราชวิทยาลัย","ชนะเลิศจากผลงาน Eibraille มหาวิทยาลัยซีเอ็มเคแอล","ชนะเลิศ Track 3 จาก MIT Media Lab",
  "ร่วมเสนอการทดลองฟิสิกส์ในสภาวะไร้น้ำหนัก","เข้ารอบ 20 ทีมสุดท้าย สำนักงานนวัตกรรมแห่งชาติ","ผ่านเข้ารอบระดับประเทศ จัดโดย NECTEC",
  "หนึ่งในสามทีมสุดท้ายของประเทศไทย","ติด 10 อันดับแรก ประเภทบุคคลระดับโรงเรียน","เข้ารอบสุดท้ายที่อินเดีย",
  "Inspire Award อันดับ 3 ทีม PRCGCMinerva Gen 3","Present Award ครั้งที่ 6 ของ JAXA บนสถานีอวกาศนานาชาติ",
  "เหรียญทองแดง วิชาภาษาอังกฤษ ระดับมัธยมศึกษาตอนปลาย","ร่วมค่ายคัดเลือกตัวแทนประเทศไทยสำหรับ IYPT ครั้งที่ 37 โดย สสวท.",
  "รางวัลชมเชยระดับประเทศ ครั้งที่ 8","รางวัลเชิดชูเกียรติจากผลงาน Eibraille","รางวัล Merit ระดับนานาชาติ",
  "รางวัล Merit รอบคัดเลือกระดับประเทศสำหรับ APICTA","นักเรียนผู้มีผลงานดีเด่น โรงเรียนปรินส์รอยแยลส์วิทยาลัย","อันดับ 3 ระดับประเทศ ครั้งที่ 7","เหรียญเงิน","รางวัลคุณภาพระดับประเทศ",
];
const history = [
  "เริ่มเรียนที่โรงเรียนปรินส์รอยแยลส์วิทยาลัย ในโครงการ Gifted Computer และ Gifted Math",
  "เรียนภาษาที่ Brighton Language College ประเทศอังกฤษ ช่วงเดือนมีนาคมถึงเมษายน",
  "ได้รับรางวัลระดับนานาชาติครั้งแรกจาก APICTA","ก่อตั้ง Dekport และคว้ารางวัลชนะเลิศ CMKL จาก Eibraille",
  "ได้รับรางวัล Swift Student Challenge จาก Syntaxia","ได้รับรางวัล Distinguished Winner จาก Neuralia ระหว่างเรียนชั้น ม.6",
  "บรรยายในงาน Today at Apple Iconsiam เป็นผู้ช่วยสอน Swift Camp เชียงใหม่ และจัดงาน Shipaton เชียงใหม่ร่วมกับ DekPort",
];

function Content({path}:{path:string}) {
  switch(path) {
    case "/works": return <>
      <ProjectList thai />
    </>;
    case "/awards": return <ItemList items={AWARDS.map((a,i) => ({title:a.title,meta:a.year,desc:recognition[i],href:a.href}))} />;
    case "/research": return <ItemList items={[
      ...CVES.map(id => ({title:id,desc:CVE_INFO[id].product+" · "+CVE_INFO[id].th,meta:"CVSS "+CVE_INFO[id].score.toFixed(1),href:"https://www.cve.org/CVERecord?id="+id})),
      {title:"PadPim · แป้นพิมพ์สะบัดภาษาไทย",desc:"DOI "+PAPER.doi,meta:"Zenodo",href:PAPER.href},
    ]} />;
    case "/stack": return <ItemList items={STACK.map((s,i) => ({title:["ภาษาโปรแกรม","ปัญญาประดิษฐ์","เว็บ","Apple","เครื่องมือพัฒนา"][i],desc:s.items.join(", ")}))} />;
    case "/contact": return <>
      <p>ติดต่อผมได้ทางอีเมล {SITE.email} ปกติผมตอบภายในหนึ่งวัน ยินดีคุยเรื่องงานวิจัย การทำงานร่วมกัน และการเข้าถึงเทคโนโลยีครับ</p>
      <ItemList items={SOCIALS.map(s => ({title:s.name,desc:s.handle,href:s.href}))} />
    </>;
    case "/about": return <>
      <p>ผมชื่อ{SITE.thaiName} เรียกผมว่าจีนก็ได้ครับ ผมอายุ {SITE.age} ปี อยู่ที่เชียงใหม่ เริ่มเขียนโปรแกรมมาก่อนที่จะเขียนเป็นเรื่องเป็นราวได้สักพักใหญ่</p>
      <p className="card">ผมอยากรู้ว่า AI ตัดสินใจอย่างไร ระบบพังตรงไหนได้บ้าง และจะออกแบบอย่างไรให้ทุกคนใช้ได้ คำถามพวกนี้พาผมไปทำ Eibraille, Dekport และแอปที่ส่งประกวด Swift Student Challenge ทั้งสองปี</p>
      <AboutMore thai />
      <ItemList items={TIMELINE.map((t,i) => ({title:history[i],desc:t.year}))} />
    </>;
    case "/blog": return <AllPosts thai />;
    case "/activities": return <Activities thai />;
    case "/play": return <Playground thai />;
    default: return notFound();
  }
}

function ApplePark() {
  const photo = (name:string,alt:string) => <Image src={"/assets/blog/apple-park/"+name+".webp"} alt={alt} width={900} height={680} />;
  return <article className="stack-sm">
    <div className="post-hero">{photo("tim-cook","จีนกับ Tim Cook ที่ Apple Park")}</div>
    <header className="post-head"><h1>{article.title}</h1><p>{article.sub}</p></header>
    <p>ทุกปี Apple คัดเลือกผู้ชนะ Swift Student Challenge 350 คนจากทั่วโลก ในจำนวนนี้ 50 คนจะได้รับรางวัล Distinguished Winner และได้เดินทางไปคูเปอร์ติโน ปี 2026 ผมเป็นหนึ่งในนั้นจากผลงาน <Link className="tu" href="/th/works/neuralia">Neuralia</Link></p>
    <p>ผมทำแอปนี้ให้เด็กอายุ 13 ปีขึ้นไปได้ลองเรียนเรื่อง AI ผ่านแชตบอต ภาพเล่าเรื่อง และมินิเกม ตั้งแต่การเขียนพรอมต์ การประมวลผลและจำแนกภาพ ไปจนถึงการฝึกโมเดลของตัวเอง เรื่องต่อไปนี้คือสิ่งที่เกิดขึ้นหลังจากส่งผลงานไปแล้ว</p>
    <section className="card post-day"><h2>7 มิถุนายน · ได้เจอเพื่อนใหม่</h2>
      <p>วันแรก ผมได้เจอเพื่อนอีกหลายคนจากประเทศที่เคยเห็นชื่อแค่บนตารางคะแนน พวกเราต่างคนต่างใช้เวลาหลายเดือนอยู่กับ Xcode แล้วจู่ ๆ ก็ได้มายืนอยู่ด้วยกันที่นี่</p>
      <p>วิศวกรเบื้องหลัง Genmoji, Live Camera, Swift และ Siri มาเล่าเรื่องงานให้ฟัง ผมได้ฝึกนำเสนอแบบ Apple ด้วย บอกว่าทำอะไร บอกว่าทำไมถึงสำคัญ แล้วหยุดพูด จากนั้น Tim Cook กับ John Ternus ก็เดินออกมาที่สนามหญ้า</p>
    </section>
    <div className="shots">{photo("group-photo","ผู้ได้รับรางวัล Distinguished Winner")}{photo("friend-selfie","ถ่ายรูปกับเพื่อนใหม่")}</div>
    <section className="card post-day"><h2>8 มิถุนายน · ดูคีย์โน้ต WWDC26</h2>
      <p>ผมมาถึงเช้ามากจนสนามหญ้ายังว่างอยู่เกือบชั่วโมง พอเริ่มคีย์โน้ต เรานั่งดูถ่ายทอดสดด้วยกันกลางแจ้ง เป็นความรู้สึกแปลกดีที่ได้ยินทั้งข่าวใหม่และเสียงตอบรับจากคนรอบตัวในวินาทีเดียวกัน</p>
      <p>ช่วงที่เหลือของวันเราได้ลองใช้สิ่งที่เพิ่งเปิดตัวไปกับคนที่ลงมือสร้างมันขึ้นมา</p>
    </section>
    <div className="shots">{photo("keynote-crowd","ชมคีย์โน้ตจากสนามหญ้า")}{photo("lunch-lawn","สนามหญ้าตอน 8.48 น.")}</div>
    <section className="card post-day"><h2>9 มิถุนายน · ฟังคำแนะนำจากวิศวกร</h2>
      <p>วันสุดท้ายผมได้นำเสนอ Neuralia ให้ทีม Apple แบบตัวต่อตัว คนที่เคยสร้างผลิตภัณฑ์ให้ผู้ใช้เป็นพันล้านคนช่วยชี้ชัดว่าส่วนไหนของไอเดียยังไม่ช่วยผู้ใช้ โดยเฉพาะเรื่องการเข้าถึง ซึ่งเป็นช่วงที่ผมยังนึกถึงบ่อยที่สุด</p>
      <p>ผมกลับบ้านพร้อมรายการที่ต้องแก้และแชตกลุ่มที่สมาชิกอยู่กันคนละเขตเวลา</p>
    </section>
    <div className="shots">{photo("engineer-talk","นำเสนอ Neuralia")}{photo("accessibility","กิจกรรมด้านการเข้าถึง")}</div>
    <div className="post-banner">{photo("hoodie-ring","มองอาคารวงแหวนจากสนามหญ้า")}</div>
    <p>ตอนทำ Neuralia ผมต้องคิดว่าจะเล่าเรื่อง AI อย่างไรให้เด็กอายุ 13 ปีอยากฟังจนจบ ที่ Apple Park ผมได้เรียนรู้ต่อว่าจะทำให้คนอื่นเข้าใจและใช้งานสิ่งที่เราสร้างได้อย่างไร ทั้งวิธีคิดแบบวิศวกร การนำเสนอ การรับคำแนะนำ และการเรียนรู้จากคนที่มาจากทั่วโลก</p>
    <Link className="tu" href="/th/blog">กลับไปหน้าบทความ</Link>
  </article>;
}

export default async function ThaiPage({params}:Props) {
  const path = "/"+(await params).path.join("/");
  const work = thaiWorks.find(w => w.path === "/th"+path);
  if (work) return <WorkDetail work={work} thai />;
  const vlog = VLOGS.find(v => "/blog/"+v.slug === path);
  if (vlog) return <Vlog vlog={vlog} thai />;
  if (path === "/blog/apple-park") return <SubPage current="/blog" detail thai><ApplePark /></SubPage>;
  return <SubPage current={path} thai><Content path={path} /></SubPage>;
}
