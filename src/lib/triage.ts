import type { Level, LogEntry, TriageInput, TriageResult } from "./types";

export const CONSCIOUSNESS = ["Responsive", "Confused", "Unresponsive"];
export const BREATHING = ["Normal", "Labored", "Not Breathing"];
export const INJURIES = ["Severe Bleeding", "Suspected Fracture", "Head Injury", "Snakebite", "Burn", "Trapped/Crush Injury", "Mild/Other"];
export const HAZARDS = ["Earthquake Aftershocks", "Landslide", "Flood/Water", "Fire", "Safe Area"];

const INJURY_STEPS: Record<string, string[]> = {
  "Severe Bleeding": ["Press firmly on the wound with clean cloth. Do not lift to check.", "If blood soaks through, add more cloth on top and keep pressing.", "Raise the injured limb above heart level if no fracture is suspected.", "Use a tourniquet 5 cm above the wound only for limb bleeding that will not stop. Note the time.", "Keep the person lying down and warm."],
  "Suspected Fracture": ["Keep the limb still. Do not straighten it.", "Splint above and below the break with sticks or rolled cloth, padded softly.", "Check feeling and warmth of fingers or toes after splinting.", "Apply a cold pack wrapped in cloth for swelling.", "Move only if the area is unsafe."],
  "Head Injury": ["Keep head, neck and spine in line. Do not move unless in danger.", "Press clean cloth on bleeding scalp wounds, gently.", "Watch for vomiting, drowsiness, fits or clear fluid from nose or ears.", "If vomiting, roll the person on their side, keeping the neck straight.", "Do not give food, water or medicine."],
  Snakebite: ["Move away from the snake. Keep the person calm and still.", "Immobilize the bitten limb at or below heart level with a splint.", "Remove rings, watches and tight clothing before swelling starts.", "Do NOT cut, suck, apply a tourniquet or ice. Do not use herbs.", "Go to the nearest hospital with antivenom (Bharatpur / Terai hospitals). Note the time of the bite."],
  Burn: ["Stop the burning. Remove the person from the heat source.", "Cool the burn with clean running water for 20 minutes.", "Remove rings and loose clothing near the burn. Do not pull off stuck cloth.", "Cover loosely with clean non-fluffy cloth or cling film.", "Do not pop blisters or apply oil, toothpaste or ash."],
  "Trapped/Crush Injury": ["Do not pull the person free if a limb is crushed for over 15 minutes. Call rescue (1114).", "Check breathing and control any bleeding you can reach.", "Keep the person talking, warm and reassured.", "Clear dust from the face. Give small sips of water only if fully alert.", "Tell rescuers how long the person has been trapped."],
  "Mild/Other": ["Clean small wounds with clean water and cover with a dry dressing.", "Rest, give water and keep the person warm.", "Recheck breathing and alertness every 10 minutes.", "Seek care if pain, swelling or confusion increases."],
};

const HAZARD_NOTE: Record<string, string> = {
  "Earthquake Aftershocks": "Move to open ground away from buildings, walls and power lines before treating. Drop, cover and hold on during shaking.",
  Landslide: "Move across the slope, away from the debris path and uphill of any water flow. Treat only when safe.",
  "Flood/Water": "Get to higher ground. Never walk through moving water and keep away from fallen power lines.",
  Fire: "Leave the smoke area first. Stay low, cover mouth with wet cloth and move upwind.",
  "Safe Area": "Area is safe. Treat where the person lies.",
};

const BASIC = ["Check for danger, then check the person.", "If Not Breathing: tilt head back, lift chin and give 30 chest compressions (hands center of chest, 5 to 6 cm deep, 100-120 per minute), then 2 rescue breaths. Repeat."];

export function classify(i: TriageInput): TriageResult {
  const reasons: string[] = [];
  let level: Level = "GREEN";
  const raise = (l: Level, why: string) => {
    reasons.push(why);
    if (l === "RED" || (l === "YELLOW" && level === "GREEN")) level = l;
  };
  if (i.breathing === "Not Breathing") raise("RED", "Not breathing: immediate life threat.");
  if (i.breathing === "Labored") raise("RED", "Labored breathing: airway or lung compromise.");
  if (i.consciousness === "Unresponsive") raise("RED", "Unresponsive: cannot protect own airway.");
  if (i.consciousness === "Confused") raise("YELLOW", "Confused: altered mental state.");
  if (i.injury === "Severe Bleeding") raise("RED", "Severe bleeding can cause fatal blood loss within minutes.");
  if (i.injury === "Trapped/Crush Injury") raise("RED", "Crush injury risks shock and toxin release on release.");
  if (i.injury === "Head Injury") raise(i.consciousness !== "Responsive" ? "RED" : "YELLOW", i.consciousness !== "Responsive" ? "Head injury with altered consciousness." : "Head injury needs observation and medical review.");
  if (i.injury === "Snakebite") raise(i.consciousness !== "Responsive" || i.breathing !== "Normal" ? "RED" : "YELLOW", "Snakebite: antivenom and monitoring needed. Venom may affect breathing.");
  if (i.injury === "Suspected Fracture") raise("YELLOW", "Suspected fracture needs splinting and imaging.");
  if (i.injury === "Burn") raise("YELLOW", "Burn needs cooling and assessment for depth and area.");
  if (i.hazard !== "Safe Area") raise("YELLOW", `Active hazard (${i.hazard}) raises risk. Relocate before extended care.`);
  if (reasons.length === 0) reasons.push("Alert, breathing normally, minor injury, safe area.");
  const first = i.breathing === "Not Breathing" || i.consciousness === "Unresponsive" ? BASIC : [];
  return { level, reasons, steps: [...first, ...INJURY_STEPS[i.injury]], hazardNote: HAZARD_NOTE[i.hazard] };
}

const L = "ABCDEFGHJKLMNPQRSTUVWXYZ";
export function makeCode(): string {
  const r = (n: number) => Math.floor(Math.random() * n);
  return `${L[r(L.length)]}${L[r(L.length)]}${L[r(L.length)]}-${r(10)}${r(10)}${L[r(L.length)]}`;
}

export const fmtTime = (iso: string) => new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: false });

export function buildSms(e: LogEntry): string {
  return `SURAKSHA ${e.code} ${e.level} ${fmtTime(e.time)} | ${e.injury} | ${e.summary}`;
}

export function summarize(i: TriageInput): string {
  return `${i.consciousness}, breathing ${i.breathing.toLowerCase()}, hazard: ${i.hazard}`;
}
