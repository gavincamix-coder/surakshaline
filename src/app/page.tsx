"use client";
import { useCallback, useEffect, useState } from "react";
import { BookOpen, ClipboardList, Phone, Stethoscope } from "lucide-react";
import Header from "@/components/Header";
import TriageTab from "@/components/TriageTab";
import GuidesTab from "@/components/GuidesTab";
import ContactsTab from "@/components/ContactsTab";
import LogsTab from "@/components/LogsTab";
import { clearLogs, loadLogs, saveLog } from "@/lib/storage";
import type { LogEntry } from "@/lib/types";

const TABS = [
  { id: "triage", label: "Triage", icon: Stethoscope },
  { id: "guides", label: "Guides", icon: BookOpen },
  { id: "contacts", label: "Contacts", icon: Phone },
  { id: "logs", label: "Logs", icon: ClipboardList },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function Home() {
  const [tab, setTab] = useState<TabId>("triage");
  const [networkOnline, setNetworkOnline] = useState(true);
  const [simulated, setSimulated] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  useEffect(() => {
    setNetworkOnline(navigator.onLine);
    setLogs(loadLogs());
    const on = () => setNetworkOnline(true);
    const off = () => setNetworkOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);

  const onSave = useCallback((e: LogEntry) => setLogs(saveLog(e)), []);
  const onClear = useCallback(() => { clearLogs(); setLogs([]); }, []);
  const online = networkOnline && !simulated;

  return (
    <div className="mx-auto flex min-h-dvh max-w-3xl flex-col px-3 pb-28 pt-3 sm:px-5">
      <Header online={online} simulated={simulated} onToggle={() => setSimulated((s) => !s)} />
      <main className="mt-4 flex-1">
        {tab === "triage" && <TriageTab onSave={onSave} />}
        {tab === "guides" && <GuidesTab />}
        {tab === "contacts" && <ContactsTab />}
        {tab === "logs" && <LogsTab logs={logs} onClear={onClear} />}
      </main>
      <nav aria-label="Main" className="glass fixed inset-x-3 bottom-3 z-20 mx-auto grid max-w-3xl grid-cols-4 gap-1 p-1.5">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setTab(id)} aria-current={tab === id ? "page" : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl text-xs font-semibold ${tab === id ? "bg-slate-100 text-slate-900" : "text-slate-300 hover:bg-slate-700/60"}`}>
            <Icon size={20} aria-hidden />
            {label}
            {id === "logs" && logs.length > 0 && <span className="sr-only">{logs.length} saved</span>}
          </button>
        ))}
      </nav>
    </div>
  );
}
