"use client";
import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import type { LogEntry } from "@/lib/types";
import { buildSms, fmtTime } from "@/lib/triage";
import LevelBadge from "./LevelBadge";

export default function LogsTab({ logs, onClear }: { logs: LogEntry[]; onClear: () => void }) {
  const [confirm, setConfirm] = useState(false);

  const exportTxt = () => {
    const text = `SurakshaLine handoff log (${new Date().toISOString()})\n\n` + logs.map(buildSms).join("\n") + "\n";
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url; a.download = "surakshaline-log.txt";
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(url);
  };

  if (logs.length === 0) {
    return <p className="glass p-5 text-slate-300">No saved assessments yet. Finish a triage and choose “Save to Local Log”. Records stay on this device.</p>;
  }
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <button className="btn" onClick={exportTxt}><Download size={18} aria-hidden /> Export as text</button>
        {confirm ? (
          <>
            <button className="btn btn-primary" onClick={() => { onClear(); setConfirm(false); }}>Yes, delete all {logs.length}</button>
            <button className="btn" onClick={() => setConfirm(false)}>Cancel</button>
          </>
        ) : (
          <button className="btn" onClick={() => setConfirm(true)}><Trash2 size={18} aria-hidden /> Clear records</button>
        )}
      </div>
      <ul className="space-y-2">
        {logs.map((l) => (
          <li key={l.code} className="glass flex flex-wrap items-center justify-between gap-2 p-3">
            <div>
              <p className="font-mono text-2xl font-bold tracking-widest">{l.code}</p>
              <p className="text-sm text-slate-300">{fmtTime(l.time)} · {l.injury}</p>
              <p className="text-xs text-slate-400">{l.summary}</p>
            </div>
            <LevelBadge level={l.level} short />
          </li>
        ))}
      </ul>
    </section>
  );
}
