import Image from "next/image";
import { POSTS } from "@/lib/data";

export default function Latest({thai=false}: {thai?:boolean}) {
  const post = POSTS[0];
  return <a className="latest" href={(thai ? "/th/blog/" : "/blog/")+post.slug}>
    <div>
      <span className="caption">{thai ? "ล่าสุด · มิถุนายน 2569" : "Latest · "+post.dateLabel}</span>
      <h3>{thai ? "สามวันที่ Apple Park ในฐานะ Distinguished Winner" : post.title}</h3>
      <p>{thai ? "ตั้งแต่พบ Tim Cook ไปจนถึงการนำเสนอ Neuralia ให้ทีมวิศวกร Apple ฟังที่ WWDC26" : "Three days at WWDC26, from meeting Tim Cook to talking with Apple engineers."}</p>
    </div>
    <Image src="/assets/blog/apple-park/tim-cook.webp" width={250} height={156} alt="Meeting Tim Cook at Apple Park" />
  </a>;
}
