"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function Contents() {
  const [items, setItems] = useState<{id:string; title:string}[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const headings = Array.from(document.querySelectorAll<HTMLElement>("article h2"));
    headings.forEach((heading, index) => { heading.id ||= "section-" + index; });
    const update = () => {
      const passed = headings.filter(el => el.getBoundingClientRect().top < innerHeight * .44);
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      setActive(bottom ? headings.length-1 : Math.max(0, passed.length-1));
    };
    const frame = requestAnimationFrame(() => {
      setItems(headings.map(h => ({id:h.id, title:h.innerText})));
      update();
    });
    window.addEventListener("scroll", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
    };
  }, []);
  return <nav className="contents" aria-label="On this page">
    {items.map(({id,title}, i) => <a key={id} href={"#"+id} aria-current={i === active ? "location" : undefined}>
      {i === active && <Image src="/assets/profile-cutout.webp" alt="" width={28} height={28} />}
      {title}
    </a>)}
  </nav>;
}
