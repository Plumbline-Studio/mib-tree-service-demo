import Link from "next/link";
import { Shell } from "../../components/layout/Shell";
import { people } from "../../lib/layout";

const steps = [
  ["🎙", "Thomas talks", "He presses one button in the app on his phone and says it. A call, a reminder, a job."],
  ["📥", "It goes where he says", "Say \"David\" or \"Mike\" and it goes to that person. Otherwise it lands in Kat's inbox."],
  ["➡️", "Not sure? Flagged", "If it isn't clear who it's for, it is flagged for Kat. It never guesses."],
  ["📺", "Everyone sees the day", "The big screen shows the calendar. Phones show each job."],
];

export default function Page() {
  return (
    <Shell at="plan" title="How Home Base fits together" line="One hub for Kat. A big screen for the shop. A phone screen for each person.">
      <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
        <Link href="/hub" className="rounded-2xl border-l-[8px] border-[#ec9220] bg-[var(--surface)] p-5 hover:bg-[var(--sunk)]">
          <div className="label">Desktop · Kat</div>
          <h2 className="font-display text-4xl leading-none">Kat's hub</h2>
          <p className="mt-2 text-[15px] text-[var(--ink-soft)]">The full place to run the business. Inbox, calendar, each business, bills, files. Money shows here. Kat is first to know.</p>
          <span className="mt-3 inline-block text-sm font-bold text-[var(--brand-strong)]">Open the hub →</span>
        </Link>
        <Link href="/hub/big-screen" className="rounded-2xl bg-[#0c0701] p-5 text-[#fdf3e7] hover:bg-[#1c140c]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#b0a08c]">TV in the shop · a tab in the hub</div>
          <h2 className="font-display text-4xl leading-none">Big screen</h2>
          <p className="mt-2 text-[15px] text-[#e6d8c6]">The month calendar. Where we go today and tomorrow, what to stage, who is out. No money.</p>
          <span className="mt-3 inline-block text-sm font-bold text-[#ec9220]">Open the big screen →</span>
        </Link>
      </div>

      <h2 className="font-display mt-6 text-3xl leading-none">Phone views</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {people.map((p) => (
          <Link key={p.id} href={`/phone/${p.id}`} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 hover:border-[#ec9220]">
            <div className="font-display text-2xl leading-none">{p.name}</div>
            <div className="text-xs text-[var(--muted)]">{p.job}</div>
            <div className="mt-2 text-sm font-semibold">{p.phone}</div>
          </Link>
        ))}
      </div>

      <h2 className="font-display mt-6 text-3xl leading-none">Getting the phone off Thomas</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([i, t, d], n) => (
          <div key={t} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="text-3xl">{i}</div>
            <div className="mt-1 font-semibold">{n + 1}. {t}</div>
            <p className="text-sm text-[var(--ink-soft)]">{d}</p>
          </div>
        ))}
      </div>

      <h2 className="font-display mt-6 text-3xl leading-none">How calls come in</h2>
      <p className="mt-1 text-sm text-[var(--muted)]">Thomas keeps his business number. It moves into the phone app, and he gets a new personal number on the same phone.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Press 1: estimates", "Rings David. Kat sees it too."],
          ["Press 2: sales", "Rings Kat."],
          ["Press 3: Thomas", "For the crew when it can't wait."],
          ["After 6 PM", "Calls go to Thomas. He has a switch to take every call, like in a storm."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4">
            <div className="font-semibold">{t}</div>
            <p className="text-sm text-[var(--ink-soft)]">{d}</p>
          </div>
        ))}
      </div>

      <p className="mt-6 text-sm text-[var(--muted)]">Other ideas we looked at: <Link className="underline" href="/ideas/flow">job board</Link>, <Link className="underline" href="/ideas/stock">stock and money</Link>, <Link className="underline" href="/ideas/inbox">talk-first inbox</Link>.</p>
    </Shell>
  );
}
