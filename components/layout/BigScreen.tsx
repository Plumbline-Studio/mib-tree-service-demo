"use client";
import React from "react";
import Link from "next/link";
import { cal, monthLabel, monthStart, monthLength, where, type CalItem } from "../../lib/layout";
import { cx } from "../ui";

const color: Record<CalItem["kind"], string> = { job: "#ec9220", out: "#2f6690", remind: "#6b5d4f" };
const nameOf: Record<CalItem["kind"], string> = { job: "Tree job", out: "Someone out", remind: "Reminder" };

export function Legend() {
  return (
    <div className="flex flex-wrap gap-3 text-sm">
      {(Object.keys(color) as CalItem["kind"][]).map((k) => (
        <span key={k} className="flex items-center gap-1.5 font-semibold"><span className="h-3 w-3 rounded" style={{ background: color[k] }} />{nameOf[k]}</span>
      ))}
    </div>
  );
}

export function MonthGrid({ big }: { big?: boolean }) {
  const cells: (number | null)[] = [...Array(monthStart).fill(null), ...Array.from({ length: monthLength }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-[#fdf3e7]">
        <div className="font-display text-3xl leading-none">{monthLabel}</div>
        <div className="text-[#e6d8c6]"><Legend /></div>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d} className="pb-1 text-center text-xs font-bold uppercase tracking-wider text-[#b0a08c]">{d}</div>)}
        {cells.map((n, i) => (
          <div key={i} className={cx("rounded-md p-1.5", big ? "min-h-[92px]" : "min-h-[76px]", n ? (n === 4 ? "bg-[#3a2610] ring-2 ring-[#ec9220]" : "bg-[#1f1810]") : "")}>
            {n && <div className="text-sm font-bold text-[#e6d8c6]">{n}</div>}
            {n && (cal[n] || []).map((e) => (
              <div key={e.t} className="mt-1 truncate rounded px-1 py-0.5 text-[11px] font-semibold text-white" style={{ background: color[e.kind] }} title={e.t}>{e.t}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Panel({ title, children, tone }: { title: string; children: React.ReactNode; tone?: string }) {
  return (
    <div className="rounded-lg bg-[#1f1810] p-3" style={tone ? { borderTop: `4px solid ${tone}` } : undefined}>
      <div className="text-xs font-bold uppercase tracking-wider text-[#ec9220]">{title}</div>
      <div className="mt-1.5 space-y-1.5 text-[15px] text-[#fdf3e7]">{children}</div>
    </div>
  );
}

export default function BigScreen() {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <Link href="/hub" className="rounded-lg bg-white/10 px-3 py-1.5 text-sm font-bold hover:bg-white/20">← Back to Kat's hub</Link>
        <span className="text-sm text-[#b0a08c]">Kat opens this from the hub and sends it to the TV. No dollar amounts show here.</span>
      </div>
      <div className="overflow-hidden rounded-2xl border-[6px] border-[#2a2018] bg-[#14100b] p-4 shadow-2xl">
        <div className="mb-3 flex items-end justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#ec9220]">MIB · This is what we're doing</div>
            <div className="font-display text-5xl leading-none text-[#fdf3e7]">Friday, Dec 4</div>
          </div>
          <div className="font-display text-5xl leading-none text-[#fdf3e7]">7:15 AM</div>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1fr_360px]">
          <MonthGrid big />
          <div className="space-y-3">
            <Panel title="Where we're going today" tone="#ec9220">
              {where.today.map((w) => <div key={w.crew}><b>{w.crew} ({w.lead}):</b> {w.job}. {w.work}.{w.note && <span className="text-[#f5b35e]"> {w.note}.</span>}</div>)}
            </Panel>
            <Panel title="Tomorrow">
              {where.tomorrow.map((w) => <div key={w.crew}><b>{w.crew}:</b> {w.job}. {w.note}.</div>)}
            </Panel>
            <Panel title="Stage or leave behind">
              {where.stage.map((s) => <div key={s}>• {s}</div>)}
            </Panel>
            <Panel title="Who's out" tone="#2f6690">
              {where.out.map((s) => <div key={s}>• {s}</div>)}
            </Panel>
            <Panel title="Done yesterday">
              {where.yesterday.map((s) => <div key={s}>✓ {s}</div>)}
            </Panel>
          </div>
        </div>
      </div>
    </div>
  );
}
