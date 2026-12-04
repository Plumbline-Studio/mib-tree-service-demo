"use client";
import React, { useState } from "react";
import Link from "next/link";
import { people, thomasHeard, thomasNeeds, davidLeads, davidVisits, philCrews, mikeQueue, mikeParts, where, type Person } from "../../lib/layout";
import { cx, PhotoTile } from "../ui";
import { PhoneBody } from "./Shell";

function Head({ who, big }: { who: string; big: string }) {
  return (
    <div className="mb-3">
      <div className="label">{who} · Fri Dec 4</div>
      <h3 className="font-display text-3xl leading-none">{big}</h3>
    </div>
  );
}
function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3", className)}>{children}</div>;
}

export function ThomasPhone() {
  const [rec, setRec] = useState<"idle" | "on" | "sent">("idle");
  return (
    <PhoneBody>
      <Head who="Thomas" big="Talk. Kat gets it." />
      <button
        onClick={() => setRec(rec === "on" ? "sent" : "on")}
        className={cx("flex h-28 w-full flex-col items-center justify-center rounded-2xl text-xl font-bold", rec === "on" ? "bg-[var(--safety)] text-white" : "bg-[#ec9220] text-[#0c0701]")}
      >
        <span className="text-3xl">{rec === "on" ? "■" : "🎙"}</span>
        {rec === "on" ? "Listening… tap to send" : "Hold to talk to Kat"}
      </button>
      {rec === "sent" && <div className="mt-2 rounded-lg bg-[var(--good-bg)] p-2 text-sm text-[var(--good)]">Sent to Kat's inbox. She will sort it.</div>}
      <div className="label mt-4 mb-1">Heard today and where it went</div>
      <div className="space-y-1.5">
        {thomasHeard.map((h) => (
          <Card key={h.time} className="py-2">
            <div className="text-xs text-[var(--muted)]">{h.time} → {h.went}</div>
            <div className="text-sm">{h.said}</div>
          </Card>
        ))}
      </div>
      <div className="label mt-4 mb-1">Needs a yes from you ({thomasNeeds.length})</div>
      <div className="space-y-1.5">
        {thomasNeeds.map((n) => (
          <Card key={n.text} className="py-2">
            <div className="text-xs text-[var(--muted)]">From {n.from}</div>
            <div className="text-sm font-semibold">{n.text}</div>
            <div className="mt-1.5 flex gap-1.5"><button className="btn h-9 min-h-0 flex-1 text-sm">Yes</button><button className="btn-quiet h-9 min-h-0 flex-1 text-sm">No</button><button className="btn-quiet h-9 min-h-0 text-sm">🎙</button></div>
          </Card>
        ))}
      </div>
      <div className="mt-3 rounded-lg bg-[var(--sunk)] p-2 text-center text-sm">📞 9 calls today · Kat took 7 · David took 2</div>
    </PhoneBody>
  );
}

export function DavidPhone() {
  const [step, setStep] = useState(0);
  return (
    <PhoneBody>
      <Head who="David" big="2 new leads" />
      <div className="space-y-1.5">
        {davidLeads.map((l) => (
          <Card key={l.who}>
            <div className="text-xs text-[var(--muted)]">{l.came} · {l.when}</div>
            <div className="font-semibold">{l.who}</div>
            <div className="text-sm text-[var(--ink-soft)]">{l.what}</div>
            <div className="mt-2 flex gap-1.5"><button className="btn h-9 min-h-0 flex-1 text-sm">📞 Call</button><button className="btn-quiet h-9 min-h-0 flex-1 text-sm">Book a visit</button></div>
          </Card>
        ))}
      </div>
      <div className="label mt-4 mb-1">Your visits today</div>
      <Card className="py-2">
        {davidVisits.map((v) => <div key={v.time} className="flex justify-between border-b border-[var(--line)] py-1 text-sm last:border-0"><span className="font-semibold">{v.time}</span><span>{v.who}</span></div>)}
      </Card>
      <div className="label mt-4 mb-1">New estimate</div>
      <Card>
        <div className="grid grid-cols-3 gap-1.5">
          <button onClick={() => setStep(Math.max(step, 1))} className={cx("rounded-lg p-2 text-xs font-bold", step >= 1 ? "bg-[var(--good-bg)] text-[var(--good)]" : "bg-[var(--sunk)]")}>📷 Photos</button>
          <button onClick={() => setStep(Math.max(step, 2))} className={cx("rounded-lg p-2 text-xs font-bold", step >= 2 ? "bg-[var(--good-bg)] text-[var(--good)]" : "bg-[var(--sunk)]")}>🎙 Say it</button>
          <button onClick={() => setStep(Math.max(step, 3))} className={cx("rounded-lg p-2 text-xs font-bold", step >= 3 ? "bg-[var(--good-bg)] text-[var(--good)]" : "bg-[var(--sunk)]")}>$ Price</button>
        </div>
        <button onClick={() => setStep(4)} className="btn mt-2 w-full">Send to Kat</button>
        {step === 4 && <p className="mt-1 text-xs text-[var(--good)]">Sent. Kat makes it look good and sends it out.</p>}
      </Card>
    </PhoneBody>
  );
}

export function PhilPhone() {
  return (
    <PhoneBody>
      <Head who="Phil" big="Today's crews" />
      <div className="space-y-1.5">
        {philCrews.map((c) => (
          <Card key={c.crew}>
            <div className="flex items-center justify-between"><span className="font-semibold">{c.crew} · {c.lead}</span><span className="rounded-full bg-[var(--sunk)] px-2 py-0.5 text-xs font-semibold">{c.status}</span></div>
            <div className="text-sm text-[var(--ink-soft)]">{c.job}</div>
            <div className="mt-1 text-xs text-[var(--muted)]">{c.people.join(", ")}</div>
            {c.photos > 0 && <div className="mt-2 grid grid-cols-4 gap-1">{Array.from({ length: c.photos }, (_, i) => <PhotoTile key={i} seed={i + 2} />)}</div>}
            <div className="mt-2 flex gap-1.5"><button className="btn-quiet h-9 min-h-0 flex-1 text-sm">💬 Message crew</button><button className="btn-quiet h-9 min-h-0 text-sm">Move</button></div>
          </Card>
        ))}
      </div>
      <div className="label mt-4 mb-1">Who is out</div>
      <Card className="py-2 text-sm">{where.out.map((o) => <div key={o}>• {o}</div>)}</Card>
      <div className="label mt-4 mb-1">Hours this week</div>
      <Card className="py-2 text-sm"><div className="flex justify-between"><span>Clocked in from the job</span><b>5 of 6</b></div><div className="text-xs text-[var(--muted)]">Tony did not tap in yet</div></Card>
    </PhoneBody>
  );
}

export function MikePhone() {
  const [said, setSaid] = useState("");
  return (
    <PhoneBody>
      <Head who="Mike" big="Shop list" />
      <div className="space-y-1.5">
        {mikeQueue.map((m) => (
          <Card key={m.what} className="flex items-center justify-between py-2">
            <div><div className="font-semibold">{m.what}</div><div className="text-sm text-[var(--ink-soft)]">{m.status}</div></div>
            <span className={cx("rounded-full px-2 py-0.5 text-xs font-semibold", m.tag === "Next" ? "pill-brand" : m.tag === "Parts" ? "pill-warn" : "bg-[var(--sunk)]")}>{m.tag}</span>
          </Card>
        ))}
      </div>
      <div className="label mt-4 mb-1">Parts</div>
      <Card className="py-2 text-sm">{mikeParts.map((p) => <div key={p.part} className="flex justify-between border-b border-[var(--line)] py-1 last:border-0"><span>{p.part} <span className="text-[var(--muted)]">({p.for})</span></span><b>{p.state}</b></div>)}</Card>
      <div className="label mt-4 mb-1">Tell Thomas</div>
      <div className="grid grid-cols-2 gap-1.5">
        {["Grinder is running", "Waiting on a part", "Need a hand", "Switched jobs"].map((t) => (
          <button key={t} onClick={() => setSaid(t)} className={cx("rounded-lg border p-2 text-sm font-semibold", said === t ? "border-[#ec9220] bg-[var(--chip)]" : "border-[var(--line)] bg-[var(--surface)]")}>{t}</button>
        ))}
      </div>
      {said && <p className="mt-1 text-xs text-[var(--good)]">Sent to Thomas and Kat: "{said}"</p>}
    </PhoneBody>
  );
}

export function CrewPhone() {
  const [step, setStep] = useState<"go" | "there" | "ask" | "done">("go");
  return (
    <PhoneBody>
      <Head who="Crew 1 · Marcus" big="Peters Creek church" />
      <p className="text-sm text-[var(--muted)]">Trim 6 maples off the roof · Bring the lift</p>
      <div className="mt-2 rounded-lg bg-[var(--warn-bg)] p-2 text-sm text-[var(--warn)]">Power line on the left side.</div>
      <div className="label mt-3 mb-1">David's photo: these trees</div>
      <div className="grid grid-cols-3 gap-1.5">{[0, 1, 2].map((i) => <PhotoTile key={i} seed={i} />)}</div>
      <button className="btn-quiet mt-2 w-full">🗺 Directions</button>
      {step === "go" && <button onClick={() => setStep("there")} className="btn mt-2 h-16 w-full text-lg">📷 We're here (photo)</button>}
      {step === "there" && <button onClick={() => setStep("ask")} className="btn mt-2 h-16 w-full text-lg">✅ Job done (photo)</button>}
      {step === "ask" && (
        <Card className="mt-2 border-2 border-[#ec9220]">
          <p className="font-semibold">Should Kat call them for a review?</p>
          <div className="mt-2 flex gap-2"><button onClick={() => setStep("done")} className="btn flex-1">Yes</button><button onClick={() => setStep("done")} className="btn-quiet flex-1">No</button></div>
        </Card>
      )}
      {step === "done" && <div className="mt-2 rounded-lg bg-[var(--good-bg)] p-2 text-sm text-[var(--good)]">Done. Photos and times went to Kat and Phil.</div>}
      <button className="btn-quiet mt-2 w-full">💬 Message Phil</button>
      <div className="label mt-3 mb-1">Tomorrow</div>
      <Card className="py-2 text-sm">{where.tomorrow[0].job}: {where.tomorrow[0].work}</Card>
    </PhoneBody>
  );
}

export const phoneFor: Record<Person, () => React.ReactElement> = {
  thomas: ThomasPhone, david: DavidPhone, phil: PhilPhone, mike: MikePhone, crew: CrewPhone,
};

export function PhonePicker({ at }: { at?: Person }) {
  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {people.map((p) => (
        <Link key={p.id} href={`/phone/${p.id}`} className={cx("rounded-full px-3 py-1.5 text-sm font-semibold", at === p.id ? "bg-[#0c0701] text-[#fdf3e7]" : "bg-[var(--sunk)] text-[var(--ink-soft)] hover:bg-[var(--chip)]")}>
          {p.name}
        </Link>
      ))}
      <Link href="/phone" className={cx("rounded-full px-3 py-1.5 text-sm font-semibold", !at ? "bg-[#0c0701] text-[#fdf3e7]" : "bg-[var(--sunk)] text-[var(--ink-soft)]")}>All side by side</Link>
    </div>
  );
}

export function PhoneView({ who }: { who: Person }) {
  const P = phoneFor[who];
  return <P />;
}
