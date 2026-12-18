"use client";
import { Building2, Copy, Hospital, Phone } from "lucide-react";
import { CONTACTS, PLACES } from "@/lib/data";
import { copyText } from "@/lib/clipboard";
import Toast from "./Toast";
import { useToast } from "./useToast";

export default function ContactsTab() {
  const [toast, show] = useToast();
  return (
    <div className="space-y-5">
      <section aria-labelledby="nums">
        <h2 id="nums" className="mb-2 text-lg font-bold">Emergency numbers</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {CONTACTS.map((c) => (
            <a key={c.name} href={`tel:${c.tel}`} className="glass flex min-h-16 items-center gap-3 p-3 hover:bg-slate-700/50">
              <span className="rounded-full bg-red-600 p-3"><Phone size={20} aria-hidden /></span>
              <span><span className="block font-bold">{c.name}</span><span className="block text-2xl font-bold tracking-wide">{c.number}</span><span className="block text-xs text-slate-300">{c.note}</span></span>
            </a>
          ))}
        </div>
      </section>
      <section aria-labelledby="hubs">
        <h2 id="hubs" className="mb-2 text-lg font-bold">Safe hubs and hospitals</h2>
        <div className="space-y-2">
          {PLACES.map((p) => {
            const Icon = p.kind === "Hospital" ? Hospital : Building2;
            return (
              <article key={p.name} className="glass p-4">
                <div className="flex items-start gap-3">
                  <Icon size={22} aria-hidden className="mt-1 shrink-0 text-emerald-300" />
                  <div className="flex-1">
                    <h3 className="font-bold">{p.name}</h3>
                    <p className="text-sm text-slate-300">{p.area}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                      <span className="rounded-full border border-slate-400/40 px-2 py-1">{p.kind}</span>
                      <span className="rounded-full border border-slate-400/40 px-2 py-1">{p.distance}</span>
                      <span className="rounded-full border border-emerald-400/60 bg-emerald-500/15 px-2 py-1 text-emerald-200">{p.status}</span>
                    </div>
                    <p className="mt-2 text-sm">{p.landmark}</p>
                  </div>
                </div>
                <button className="btn mt-3 min-h-10 text-sm" onClick={async () => show((await copyText(`${p.name} — ${p.landmark}`)) ? "Landmark copied" : "Copy failed")}><Copy size={16} aria-hidden /> Copy landmark</button>
              </article>
            );
          })}
        </div>
        <p className="mt-2 text-xs text-slate-400">Sample directory. Confirm hospital status by phone when signal is available.</p>
      </section>
      <Toast msg={toast} />
    </div>
  );
}
