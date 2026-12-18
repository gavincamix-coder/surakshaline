export type Level = "RED" | "YELLOW" | "GREEN";
export interface TriageInput { consciousness: string; breathing: string; injury: string; hazard: string }
export interface TriageResult { level: Level; reasons: string[]; steps: string[]; hazardNote: string }
export interface LogEntry { code: string; time: string; level: Level; injury: string; summary: string }
