"use client";
import { useState } from "react";
import { ChevronDown, Search, Ban } from "lucide-react";
import { GUIDES } from "@/lib/data";

export default function GuidesTab() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>("quake");
  const term = q.trim().toLowerCase();
  const list = GUIDES.filter((g) => !term || [g.title, g.summary, ...g.steps, ...g.dont].join(" ").toLowerCase().includes(term));

  return (
    <section className="space-y-3">
      <label className="glass flex items-center gap-2 px-3">
        <Search size={18} aria-hidden />
        <span className="sr-only">Search guides</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search guides: snake, flood, bleeding..." className="min-h-12 w-full bg-transparent text-base placeholder:text-slate-400 focus:outline-none" />
      </label>
      {list.length === 0 && <p className="glass p-4 text-slate-300">No guide matches “{q}”. Try “earthquake”, “burn” or “water”.</p>}
      {list.map((g) => {
        const isOpen = term ? true : open === g.id;
        const Icon = g.icon;
        return (
          <article key={g.id} className="glass overflow-hidden">
            <button className="flex min-h-16 w-full items-center gap-3 p-4 text-left" aria-expanded={isOpen} onClick={() => setOpen(isOpen && !term ? null : g.id)}>
              <Icon size={24} aria-hidden className="shrink-0 text-amber-300" />
              <span className="flex-1"><span className="block text-lg font-bold">{g.title}</span><span className="block text-sm text-slate-300">{g.summary}</span></span>
              <ChevronDown size={20} aria-hidden className={isOpen ? "rotate-180" : ""} />
            </button>
            {isOpen && (
              <div className="space-y-3 px-4 pb-4">
                <ol className="list-decimal space-y-2 pl-5">{g.steps.map((s) => <li key={s}>{s}</li>)}</ol>
                <div className="rounded-xl border border-red-400/60 bg-red-600/15 p-3">
                  <p className="flex items-center gap-2 font-bold text-red-200"><Ban size={18} aria-hidden /> DO NOT</p>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-red-100">{g.dont.map((d) => <li key={d}>{d}</li>)}</ul>
                </div>
              </div>
            )}
          </article>
        );
      })}
    </section>
  );
}
