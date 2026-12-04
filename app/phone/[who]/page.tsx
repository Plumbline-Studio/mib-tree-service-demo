import { notFound } from "next/navigation";
import { Shell } from "../../../components/layout/Shell";
import { people, type Person } from "../../../lib/layout";
import { PhoneView, PhonePicker } from "../../../components/layout/Phones";

export function generateStaticParams() {
  return people.map((p) => ({ who: p.id }));
}

export const metadata = { title: "Phone view · Home Base", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ who: string }> }) {
  const { who } = await params;
  const p = people.find((x) => x.id === who);
  if (!p) notFound();
  return (
    <Shell at="phone" title={`${p.name}'s phone`} line={`${p.job}. ${p.line}`}>
      <PhonePicker at={p.id} />
      <PhoneView who={p.id as Person} />
    </Shell>
  );
}
