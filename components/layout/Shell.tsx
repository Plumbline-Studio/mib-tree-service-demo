"use client";
import React from "react";
import Link from "next/link";
import { Logo, cx } from "../ui";

export type Place = "plan" | "hub" | "screen" | "phone";
const nav: { id: Place; href: string; label: string }[] = [
  { id: "plan", href: "/plan", label: "Map" },
  { id: "hub", href: "/hub", label: "Kat's hub" },
  { id: "screen", href: "/hub/big-screen", label: "Big screen" },
  { id: "phone", href: "/phone", label: "Phones" },
];

// Top bar for the layout pages: where you are, and a quick way to the other parts.
export function Shell({ at, title, line, children, dark }: { at: Place; title: string; line?: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={cx("min-h-screen", dark ? "bg-[#0c0701] text-[#fdf3e7]" : "bg-[var(--bg)]")}>
      <header className="sticky top-0 z-40 border-b border-black/20 bg-[#0c0701] text-[#fdf3e7]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2">
          <Link href="/plan" className="flex items-center gap-3" aria-label="The map">
            <span className="rounded-md bg-[#fdf3e7] px-1.5 py-1"><Logo size={26} /></span>
            <span className="hidden text-sm font-semibold text-[#ec9220] sm:inline">Home Base</span>
          </Link>
          <nav className="flex flex-1 flex-wrap items-center justify-end gap-1" aria-label="Parts">
            {nav.map((n) => (
              <Link key={n.id} href={n.href} className={cx("flex h-9 items-center rounded-lg px-3 text-sm font-bold", n.id === at ? "bg-[#ec9220] text-[#0c0701]" : "bg-white/10 text-[#fdf3e7] hover:bg-white/20")}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mx-auto max-w-[1400px] px-4 pb-2">
          <div className="font-display text-2xl leading-none tracking-wide">{title}</div>
          {line && <p className="mt-1 text-sm text-[#e6d8c6]">{line}</p>}
        </div>
      </header>
      <main className="mx-auto max-w-[1400px] px-4 py-5">{children}</main>
      <footer className={cx("mx-auto max-w-[1400px] px-4 pb-8 text-xs", dark ? "text-[#b0a08c]" : "text-[var(--muted)]")}>
        Sample only. Every customer, address, message and number is made up.
      </footer>
    </div>
  );
}

export function PhoneBody({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <div className="mx-auto w-full max-w-[360px]">
      {label && <div className="mb-2 text-center text-sm font-bold">{label}</div>}
      <div className="rounded-[30px] border-[8px] border-[#0c0701] bg-[var(--bg)] p-3 shadow-xl">
        <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-[#0c0701]/20" />
        <div className="min-h-[560px]">{children}</div>
      </div>
    </div>
  );
}
