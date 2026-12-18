import Image from "next/image";
import { POSTS } from "@/lib/data";

export default function Latest() {
  const post = POSTS[0];
  return <a className="latest" href={"/blog/"+post.slug}>
    <div>
      <span className="caption">Latest · {post.dateLabel}</span>
      <h3>{post.title}</h3>
      <p>Three days at WWDC26, from meeting Tim Cook to talking with Apple engineers.</p>
    </div>
    <Image src="/assets/blog/apple-park/tim-cook.webp" width={250} height={156} alt="Meeting Tim Cook at Apple Park" />
  </a>;
}
