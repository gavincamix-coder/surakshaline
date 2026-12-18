"use client";
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, RotateCcw, Save, TriangleAlert } from "lucide-react";
import { BREATHING, CONSCIOUSNESS, HAZARDS, INJURIES, buildSms, classify, fmtTime, makeCode, summarize } from "@/lib/triage";
import { copyText } from "@/lib/clipboard";
import type { LogEntry, TriageInput } from "@/lib/types";
import LevelBadge, { LEVEL_STYLE } from "./LevelBadge";
import Toast from "./Toast";
import { useToast } from "./useToast";

const STEPS = [
  { key: "consciousness", title: "Consciousness", q: "Is the person awake and responding to you?", options: CONSCIOUSNESS },
  { key: "breathing", title: "Breathing", q: "How is their breathing?", options: BREATHING },
  { key: "injury", title: "Primary injury or symptom", q: "What is the main problem?", options: INJURIES },
  { key: "hazard", title: "Hazard environment", q: "What danger is around you?", options: HAZARDS },
] as const;

export default function TriageTab({ onSave }: { onSave: (e: LogEntry) => void }) {
  const [answers, setAnswers] = useState<Partial<TriageInput>>({});
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(false);
  const [toast, show] = useToast();
  const done = step >= STEPS.length;

  const result = useMemo(() => (done ? classify(answers as TriageInput) : null), [done, answers]);
  const entry = useMemo<LogEntry | null>(() => {
    if (!done || !result) return null;
    const a = answers as TriageInput;
    return { code: makeCode(), time: new Date().toISOString(), level: result.level, injury: a.injury, summary: summarize(a) };
  }, [done, result, answers]);

  const pick = (key: string, value: string) => { setAnswers((a) => ({ ...a, [key]: value })); setStep((s) => s + 1); };
  const restart = () => { setAnswers({}); setStep(0); setSaved(false); };

  if (!done || !result || !entry) {
    const s = STEPS[step];
    return (
      <section className="glass p-4" aria-labelledby="step-title">
        <p className="text-sm text-slate-300">Step {step + 1} of 4</p>
        <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full bg-slate-100 transition-all" style={{ width: `${(step / 4) * 100}%` }} /></div>
        <h2 id="step-title" className="mt-4 text-xl font-bold">{s.title}</h2>
        <p className="mb-3 text-slate-300">{s.q}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {s.options.map((o) => (
            <button key={o} className="btn justify-start text-left text-base" onClick={() => pick(s.key, o)}>{o}</button>
          ))}
        </div>
        {step > 0 && <button className="btn mt-4 min-h-10" onClick={() => setStep(step - 1)}><ArrowLeft size={16} aria-hidden /> Back</button>}
        <p className="mt-4 text-xs text-slate-400">No names, phone numbers or ID numbers are asked or stored.</p>
      </section>
    );
  }

  const sms = buildSms(entry);
  const style = LEVEL_STYLE[result.level];
  return (
    <div className="space-y-3">
      <section className={`glass border-2 p-4 ${style.cls.split(" ")[0]}`} aria-live="polite">
        <LevelBadge level={result.level} />
        <h2 className="mt-3 text-lg font-bold">Why this level</h2>
        <ul className="mt-1 list-disc space-y-1 pl-5 text-slate-200">{result.reasons.map((r) => <li key={r}>{r}</li>)}</ul>
        <p className="mt-3 flex gap-2 rounded-xl bg-slate-900/60 p-3 text-sm"><TriangleAlert size={18} className="mt-0.5 shrink-0 text-amber-300" aria-hidden />{result.hazardNote}</p>
      </section>
      <section className="glass p-4">
        <h2 className="text-lg font-bold">First-aid steps for {entry.injury}</h2>
        <ol className="mt-2 list-decimal space-y-2 pl-5">{result.steps.map((s) => <li key={s}>{s}</li>)}</ol>
      </section>
      <section className="glass p-4">
        <h2 className="text-lg font-bold">Handoff code</h2>
        <p className="mt-1 font-mono text-4xl font-bold tracking-widest" aria-label={`Handoff code ${entry.code}`}>{entry.code}</p>
        <p className="mt-1 text-sm text-slate-300">{fmtTime(entry.time)} · {result.level} · {entry.injury}</p>
        <p className="mt-3 break-words rounded-xl bg-slate-900/60 p-3 font-mono text-sm">{sms}</p>
        <div className="mt-3 grid gap-2 sm:grid-cols-3">
          <button className="btn" onClick={async () => show((await copyText(sms)) ? "SMS summary copied" : "Copy failed. Select the text and copy it.")}><Copy size={18} aria-hidden /> Copy SMS Summary</button>
          <button className="btn btn-primary" disabled={saved} onClick={() => { onSave(entry); setSaved(true); show("Saved to local log"); }}><Save size={18} aria-hidden /> {saved ? "Saved" : "Save to Local Log"}</button>
          <button className="btn" onClick={restart}><RotateCcw size={18} aria-hidden /> New patient</button>
        </div>
      </section>
      <Toast msg={toast} />
    </div>
  );
}
