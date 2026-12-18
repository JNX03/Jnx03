import { Portfolio } from "@/components/Portfolio";
import { SITE } from "@/lib/data";

export const metadata = {
  title: SITE.thaiName,
  description: "ผลงานของชวภณ เนติสิงหะ นักพัฒนาจากเชียงใหม่ ผู้ก่อตั้ง Dekport และผู้ได้รับรางวัล Swift Student Challenge",
  alternates:{ canonical:"/th", languages:{en:"/",th:"/th"} },
};

export default function ThaiHome() {
  return <Portfolio thai />;
}
