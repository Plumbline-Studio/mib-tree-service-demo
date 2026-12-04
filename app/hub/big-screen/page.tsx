import { Shell } from "../../../components/layout/Shell";
import BigScreen from "../../../components/layout/BigScreen";

export const metadata = { title: "Big screen · Home Base", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Shell at="screen" dark title="Big screen" line="A tab in Kat's hub. The calendar on the shop TV for everyone. Jobs, who is out, where we go today. No money.">
      <BigScreen />
    </Shell>
  );
}
