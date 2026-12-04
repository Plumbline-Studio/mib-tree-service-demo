"use client";
import React, { useState } from "react";
import Link from "next/link";
import { hubMenu, rooms, units, todayNumbers } from "../../lib/setups";
import { inbox, people, today, where, mikeQueue, mikeWeek, type Via, type InboxItem } from "../../lib/layout";
import { cx } from "../ui";
import { Tone } from "../setups/Frame";
import { MonthGrid } from "./BigScreen";

const viaIcon: Record<Via, string> = { Voicemail: "📞", Call: "📞", Text: "💬", Facebook: "f", Thomas: "🎙", David: "📝", Crew: "🌳" };
const filters: [string, (i: InboxItem) => boolean][] = [
  ["All", () => true],
  ["Not sure", (i) => !!i.unsure],
  ["From Thomas", (i) => i.via === "Thomas"],
  ["Calls", (i) => i.via === "Voicemail" || i.via === "Call"],
  ["Texts & Facebook", (i) => i.via === "Text" || i.via === "Facebook"],
  ["David & crews", (i) => i.via === "David" || i.via === "Crew"],
];

export default function KatHub() {
  const [room, setRoom] = useState("today");
  const [f, setF] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const [open, setOpen] = useState(false);
  const pick = (r: string) => { setRoom(r); setOpen(false); };
  const left = inbox.filter((i) => !done.includes(i.id));
  const current = rooms[room];

  const Item = ({ id, label, badge }: { id: string; label: string; badge?: number }) => (
    <button onClick={() => pick(id)} className={cx("flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold", room === id ? "bg-[#ec9220] text-[#0c0701]" : "text-[#e6d8c6] hover:bg-white/10")}>
      <span>{label}</span>{badge ? <span className="rounded-full bg-[#f08273] px-2 text-xs text-[#0c0701]">{badge}</span> : null}
    </button>
  );
  const Menu = (
    <nav className="flex h-full flex-col gap-4" aria-label="Hub menu">
      <div className="space-y-0.5">
        <Item id="today" label="🏠 Today" />
        <Item id="inbox" label="📥 Inbox" badge={left.length} />
        <Item id="calendar" label="📅 Calendar" />
      </div>
      {hubMenu.map((g) => (
        <div key={g.unit}>
          <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#b0a08c]">{units[g.unit].icon} {units[g.unit].label}</div>
          {g.items.map(([id, label]) => <Item key={id} id={id} label={label} />)}
        </div>
      ))}
      <div className="space-y-0.5">
        <div className="px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-[#b0a08c]">Setup</div>
        <Item id="repairs" label="Repairs (Mike)" />
        <Item id="imports" label="Import papers" />
        <Item id="phones" label="📱 Phones and people" />
        <Item id="passwords" label="🔑 Passwords" />
      </div>
      <Link href="/hub/big-screen" className="mt-auto flex items-center gap-2 rounded-lg border-2 border-[#ec9220] px-3 py-2.5 text-sm font-bold text-[#ec9220] hover:bg-white/10">
        📺 Big screen <span className="ml-auto text-xs font-semibold text-[#b0a08c]">open on the TV</span>
      </Link>
    </nav>
  );

  return (
    <div className="flex min-h-[720px] overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
      <aside className="hidden w-64 shrink-0 bg-[#1c140c] p-3 md:block">{Menu}</aside>
      <section className="min-w-0 flex-1 p-4 md:p-6">
        <button className="btn-quiet mb-4 md:hidden" onClick={() => setOpen(!open)}>☰ Menu</button>
        {open && <div className="mb-4 rounded-xl bg-[#1c140c] p-3 md:hidden">{Menu}</div>}

        {room === "today" && (
          <div>
            <div className="label">{today}</div>
            <h2 className="font-display text-4xl leading-none">Good morning, Kat</h2>
            <button onClick={() => pick("inbox")} className="mt-4 block w-full rounded-2xl border-2 border-[#ec9220] p-4 text-left hover:bg-[var(--sunk)]">
              <div className="label" style={{ color: "#9a5204" }}>You are first to know · {left.length} new</div>
              <div className="mt-1 text-[15px]">{left.filter((i) => i.unsure).length} not sure who it's for, {left.filter((i) => i.via === "Thomas").length} from Thomas, {left.filter((i) => i.via === "Voicemail" || i.via === "Call").length} voicemail, {left.filter((i) => i.via === "Text" || i.via === "Facebook").length} texts and Facebook, {left.filter((i) => i.via === "David" || i.via === "Crew").length} from David and the crews.</div>
            </button>
            <div className="label mt-5 mb-2">Money today (shows here, never on the big screen)</div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {todayNumbers.map((t) => (
                <div key={t.unit} className="rounded-2xl border border-[var(--line)] p-4" style={{ borderLeft: `6px solid ${units[t.unit].color}` }}>
                  <div className="text-sm font-semibold" style={{ color: units[t.unit].color }}>{units[t.unit].icon} {units[t.unit].label}</div>
                  <div className="font-display mt-1 text-3xl leading-none">{t.big}</div>
                  <div className={cx("mt-1 text-sm", t.tone === "bad" ? "text-[var(--bad)]" : "text-[var(--muted)]")}>{t.small}</div>
                </div>
              ))}
            </div>
            <div className="label mt-5 mb-2">Where crews are today</div>
            <div className="grid gap-3 sm:grid-cols-2">
              {where.today.map((w) => (
                <div key={w.crew} className="rounded-xl bg-[var(--sunk)] p-3 text-sm"><b>{w.crew} · {w.lead}:</b> {w.job}. {w.work}.</div>
              ))}
            </div>
          </div>
        )}

        {room === "inbox" && (
          <div>
            <h2 className="font-display text-4xl leading-none">Inbox</h2>
            <p className="text-sm text-[var(--muted)]">Calls, voicemails (typed out), texts, Facebook, what Thomas says, David's estimates and crew Done taps. All in one list. If Thomas names a person, it goes straight to them and shows here too. If it's not clear, it waits under Not sure.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {filters.map(([l], i) => (
                <button key={l} onClick={() => setF(i)} className={cx("rounded-full px-3 py-1.5 text-sm font-semibold", f === i ? "bg-[#0c0701] text-[#fdf3e7]" : "bg-[var(--sunk)] text-[var(--ink-soft)]")}>{l}</button>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {left.filter((i) => filters[f][1](i)).map((i) => (
                <div key={i.id} className="rounded-xl border border-[var(--line)] p-3">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--sunk)] font-bold">{viaIcon[i.via]}</span>
                    <b>{i.from}</b><span className="text-[var(--muted)]">{i.via} · {i.time}</span>
                    {i.unsure && <Tone tone="bad">Not sure who this is for</Tone>}
                    {i.to && !i.unsure && <Tone>Went to {i.to}</Tone>}
                    {i.missing && <Tone tone="bad">Missing: {i.missing}</Tone>}
                    {i.money && <Tone>{i.money}</Tone>}
                  </div>
                  <p className="mt-1.5 text-[15px]">{i.said}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="text-sm text-[var(--ink-soft)]">Next: {i.next}</span>
                    <span className="ml-auto flex gap-1.5">
                      <button className="btn-quiet h-9 min-h-0 text-sm">Send to David</button>
                      <button className="btn-quiet h-9 min-h-0 text-sm">Send to Mike</button>
                      <button className="btn-quiet h-9 min-h-0 text-sm">Put on calendar</button>
                      <button onClick={() => setDone([...done, i.id])} className="btn h-9 min-h-0 text-sm">Done</button>
                    </span>
                  </div>
                </div>
              ))}
              {left.length === 0 && <p className="text-sm text-[var(--muted)]">All caught up.</p>}
            </div>
          </div>
        )}

        {room === "calendar" && (
          <div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <h2 className="font-display text-4xl leading-none">Calendar</h2>
              <Link href="/hub/big-screen" className="btn h-9 min-h-0 text-sm">📺 Show on the big screen</Link>
            </div>
            <p className="text-sm text-[var(--muted)]">Kat keeps this one calendar. The big screen shows the same thing, without money.</p>
            <div className="mt-3 rounded-2xl bg-[#14100b] p-3"><MonthGrid /></div>
          </div>
        )}

        {room === "repairs" && (
          <div>
            <h2 className="font-display text-4xl leading-none">Repairs</h2>
            <p className="text-sm text-[var(--muted)]">Mike's list. Anything Thomas says about a machine lands here with a level. Low and Someday get looked at once a month.</p>
            <div className="mt-3 space-y-2">
              {mikeQueue.map((m) => (
                <div key={m.what} className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--line)] p-3 text-sm">
                  <b className="w-32">{m.what}</b><span className="flex-1 text-[var(--ink-soft)]">{m.status}</span>
                  <span className="text-xs text-[var(--muted)]">From {m.from}</span>
                  <Tone tone={m.level === "Urgent" ? "bad" : undefined}>{m.level}</Tone>
                </div>
              ))}
            </div>
            <div className="label mt-5 mb-2">Weekly report for the crew meeting</div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[var(--sunk)] p-3 text-sm"><b>Done this week</b>{mikeWeek.done.map((d) => <div key={d}>• {d}</div>)}</div>
              <div className="rounded-xl bg-[var(--sunk)] p-3 text-sm"><b>Not done yet</b>{mikeWeek.notDone.map((d) => <div key={d}>• {d}</div>)}</div>
            </div>
          </div>
        )}

        {room === "imports" && (
          <div>
            <h2 className="font-display text-4xl leading-none">Import papers</h2>
            <p className="mt-2 max-w-[640px] text-[15px] text-[var(--ink-soft)]">One place to scan in shipping and customs papers for each container. Thomas sets his own prices. This page just keeps the papers together.</p>
            <button className="btn mt-3">Scan a paper</button>
            <div className="mt-3 space-y-2">
              {[["Container 5", "Bill of lading, customs form", "Arriving"], ["Container 4", "Bill of lading, invoice, customs form", "In the shop"]].map(([a, b, c]) => (
                <div key={a} className="flex flex-wrap justify-between gap-2 rounded-xl border border-[var(--line)] p-3 text-sm"><b>{a}</b><span className="text-[var(--ink-soft)]">{b}</span><span className="text-[var(--muted)]">{c}</span></div>
              ))}
            </div>
          </div>
        )}

        {room === "phones" && (
          <div>
            <h2 className="font-display text-4xl leading-none">Phones and people</h2>
            <p className="text-sm text-[var(--muted)]">Each person gets a phone screen made for their job. Kat sets who sees what.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {people.map((p) => (
                <Link key={p.id} href={`/phone/${p.id}`} className="rounded-xl border border-[var(--line)] p-3 hover:bg-[var(--sunk)]">
                  <div className="font-semibold">{p.name} <span className="text-[var(--muted)]">· {p.job}</span></div>
                  <div className="text-sm text-[var(--ink-soft)]">{p.phone}</div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {room === "passwords" && (
          <div>
            <h2 className="font-display text-4xl leading-none">Passwords</h2>
            <p className="mt-2 max-w-[640px] text-[15px] text-[var(--ink-soft)]">Passwords are not kept in Home Base. They live in a password manager that Kat and Thomas can both open. This page just lists which accounts exist and who can get in.</p>
            <div className="mt-3 space-y-2">
              {[["QuickBooks (2 logins)", "Kat, Thomas"], ["Estimates program", "Kat, Thomas"], ["Bank", "Thomas"], ["Facebook page", "Kat, Thomas"], ["Phone company", "Thomas, Kat"]].map(([a, w]) => (
                <div key={a} className="flex justify-between rounded-xl border border-[var(--line)] p-3 text-sm"><b>{a}</b><span className="text-[var(--muted)]">{w}</span></div>
              ))}
            </div>
          </div>
        )}

        {current && (
          <div>
            <div className="text-sm font-semibold" style={{ color: units[current.unit].color }}>{units[current.unit].icon} {units[current.unit].label}</div>
            <h2 className="font-display text-4xl leading-none">{current.title}</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-[15px]">
                <thead><tr className="border-b border-[var(--line)] text-xs uppercase tracking-wider text-[var(--muted)]">{current.cols.map((c) => <th key={c} className="py-2 pr-3 font-semibold">{c}</th>)}<th className="py-2" /></tr></thead>
                <tbody>
                  {current.rows.map((r) => (
                    <tr key={r.a + r.b} className="border-b border-[var(--line)]">
                      <td className="py-3 pr-3 font-semibold">{r.a}</td><td className="py-3 pr-3 text-[var(--ink-soft)]">{r.b}</td><td className="py-3 pr-3 tabular-nums">{r.c}</td>
                      <td className="py-3 text-right">{r.tag && <Tone tone={r.tone}>{r.tag}</Tone>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
