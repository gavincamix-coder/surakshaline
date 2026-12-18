import type { Level } from "@/lib/types";

export const LEVEL_STYLE: Record<Level, { label: string; cls: string }> = {
  RED: { label: "RED — Immediate / Critical", cls: "border-red-400 bg-red-600/25 text-red-200" },
  YELLOW: { label: "YELLOW — Urgent", cls: "border-amber-400 bg-amber-500/25 text-amber-200" },
  GREEN: { label: "GREEN — Minor / Stable", cls: "border-emerald-400 bg-emerald-500/25 text-emerald-200" },
};

export default function LevelBadge({ level, short }: { level: Level; short?: boolean }) {
  const s = LEVEL_STYLE[level];
  return <span className={`inline-block rounded-full border px-3 py-1 text-sm font-bold ${s.cls}`}>{short ? level : s.label}</span>;
}
