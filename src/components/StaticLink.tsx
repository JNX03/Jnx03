import type { ComponentProps } from "react";

// The VPS serves exported HTML. Native navigation also enables the shared
// element transitions between the project grid and detail pages.
export default function StaticLink(props: ComponentProps<"a">) {
  return <a {...props} />;
}
