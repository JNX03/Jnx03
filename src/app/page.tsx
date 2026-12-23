import { Portfolio } from "@/components/Portfolio";

export const metadata = {
  alternates:{ canonical:"/", languages:{en:"/",th:"/th","x-default":"/"}, types:{"application/atom+xml":"/atom.xml"} },
};

export default function Home() {
  return <Portfolio />;
}
