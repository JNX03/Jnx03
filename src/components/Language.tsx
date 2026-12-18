"use client";

import { usePathname } from "next/navigation";

export default function Language() {
  const path = usePathname();
  const thai = path === "/th" || path.startsWith("/th/");
  const other = thai ? path.slice(3) || "/" : "/th" + (path === "/" ? "" : path);
  return <a className="language" href={other} hrefLang={thai ? "en" : "th"} lang={thai ? "en" : "th"}>
    {thai ? "English" : "ไทย"}
  </a>;
}
