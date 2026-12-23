import SubPage from "@/components/SubPage";
import JsonLd from "@/components/JsonLd";
import Playground from "@/components/Playground";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const PATH = "/play";

export const metadata = pageMeta({
  title: "Play",
  description: "Draw dots and train a tiny neural network in your browser.",
  path: PATH,
});

export default function Play() {
  return (
    <SubPage current={PATH}>
      <Playground />
      <JsonLd data={breadcrumbs("Play", PATH)} />
    </SubPage>
  );
}
