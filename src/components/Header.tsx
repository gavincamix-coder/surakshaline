import { ShieldPlus, Wifi, WifiOff } from "lucide-react";

interface Props { online: boolean; simulated: boolean; onToggle: () => void }

export default function Header({ online, simulated, onToggle }: Props) {
  return (
    <header className="glass flex flex-col gap-3 p-4">
      <div className="flex items-center gap-3">
        <span className="rounded-xl bg-red-600 p-2"><ShieldPlus size={26} aria-hidden /></span>
        <div>
          <h1 className="text-xl font-bold leading-tight">SurakshaLine</h1>
          <p className="text-sm text-slate-300">Offline-First Emergency Triage for Nepal</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span role="status" className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-bold ${online ? "border-emerald-400/60 bg-emerald-500/15 text-emerald-300" : "border-amber-400/60 bg-amber-500/15 text-amber-300"}`}>
          {online ? <Wifi size={16} aria-hidden /> : <WifiOff size={16} aria-hidden />}
          {online ? "ONLINE — Synced" : "OFFLINE MODE — Local Cache Active"}
        </span>
        <button onClick={onToggle} aria-pressed={simulated} className="btn min-h-10 py-1 text-sm">
          {simulated ? "Stop simulating offline" : "Simulate Offline Mode"}
        </button>
      </div>
    </header>
  );
}
