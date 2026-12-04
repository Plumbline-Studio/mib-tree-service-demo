import { Shell } from "../../components/layout/Shell";
import KatHub from "../../components/layout/KatHub";

export const metadata = { title: "Kat's hub · Home Base", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Shell at="hub" title="Kat's hub" line="The full desktop for running the business. Everything comes here first. Money shows here.">
      <KatHub />
    </Shell>
  );
}
