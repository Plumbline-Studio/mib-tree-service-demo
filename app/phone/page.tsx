import { Shell } from "../../components/layout/Shell";
import { people } from "../../lib/layout";
import { PhoneView, PhonePicker } from "../../components/layout/Phones";

export const metadata = { title: "Phones · Home Base", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <Shell at="phone" title="Phone views" line="Each person gets a phone screen made for their job. Mostly for talking to each other, so Thomas's phone is not the middle of everything.">
      <PhonePicker />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {people.map((p) => {
          return (
            <div key={p.id}>
              <div className="mb-2 text-center"><div className="font-display text-2xl leading-none">{p.name}</div><div className="text-sm text-[var(--muted)]">{p.job} · {p.phone}</div></div>
              <PhoneView who={p.id} />
            </div>
          );
        })}
      </div>
    </Shell>
  );
}
