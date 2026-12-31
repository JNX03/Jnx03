import Image from "next/image";
import { POSTS, type Post } from "@/lib/data";

/** The newest post, or whichever one is passed in. */
export default function Latest({thai=false, post=POSTS[0]}: {thai?:boolean; post?:Post}) {
  const text = thai ? post.th : post;
  const label = post === POSTS[0] ? (thai ? "ล่าสุด · " : "Latest · ") : "";
  return <a className="latest" href={(thai ? "/th/blog/" : "/blog/")+post.slug}>
    <div>
      <span className="caption">{label+text.dateLabel}</span>
      <h3>{text.title}</h3>
      <p>{text.short}</p>
    </div>
    <Image src={post.image} width={250} height={156} alt="" />
  </a>;
}

export function AllPosts({thai=false}: {thai?:boolean}) {
  return <div className="posts">{POSTS.map(post => <Latest key={post.slug} post={post} thai={thai} />)}</div>;
}
