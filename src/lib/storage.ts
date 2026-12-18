import type { LogEntry } from "./types";
const KEY = "surakshaline.logs.v1";

export function loadLogs(): LogEntry[] {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as LogEntry[]) : [];
  } catch { return []; }
}
export function saveLog(e: LogEntry): LogEntry[] {
  const logs = [e, ...loadLogs().filter((l) => l.code !== e.code)];
  try { localStorage.setItem(KEY, JSON.stringify(logs)); } catch { /* storage full or blocked: keep in-memory result */ }
  return logs;
}
export function clearLogs(): void {
  try { localStorage.removeItem(KEY); } catch { /* storage blocked */ }
}
