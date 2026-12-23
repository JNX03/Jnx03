import SubPage from "@/components/SubPage";
import JsonLd from "@/components/JsonLd";
import Activities from "@/components/Activities";
import { breadcrumbs, pageMeta } from "@/lib/seo";

const PATH = "/activities";

export const metadata = pageMeta({
  title: "Activities",
  description: "Teaching, speaking, hosting and student leadership by Chawabhon Netisingha.",
  path: PATH,
});

export default function ActivitiesPage() {
  return (
    <SubPage current={PATH}>
      <Activities />
      <JsonLd data={breadcrumbs("Activities", PATH)} />
    </SubPage>
  );
}
