export const SAVE_KEY = "humanity-simulator-v5";
export const initialState = () => ({
  year: -10000,
  population: 32,
  food: 48,
  materials: 36,
  knowledge: 4,
  stability: 68,
  environment: 92,
  foodRatio: 1.08,
  carryingCapacity: 10_000_000,
  infrastructure: 0,
  settlement: true,
  agriculture: false,
  writing: false,
  metallurgy: false,
  science: false,
  industry: false,
  electricity: false,
  computing: false,
  ai: false,
  spaceflight: false,
  machineAgency: 0,
  machineTakeoverProgress: 0,
  machineTakeover: false,
  tech: ["stone_tools", "fire"],
  resolved: [],
  projects: [],
  history: [{ year: -10000, text: "A small group establishes a seasonal camp beside a reliable source of fresh water." }],
  decisionCount: 0,
  yearsSinceDecision: 5,
  yearsSinceEvent: 0,
  collapse: 0,
  ended: false,
  endingText: "",
  nextProjectId: 1,
  choices: { foodFocus: 0, learningFocus: 0, tradeFocus: 0, ecologicalFocus: 0 },
  worldSeed: 8147
});

export const clamp = (n, min = 0, max = 100) => Math.max(min, Math.min(max, n));
export function formatYear(y) {
  if (y < 0) return `${Math.abs(y).toLocaleString()} BCE`;
  if (y === 0) return "1 BCE";
  return `${y.toLocaleString()} CE`;
}
export function formatNumber(n) {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  return new Intl.NumberFormat("en-US", {
    notation: abs >= 1_000_000 ? "compact" : "standard",
    maximumFractionDigits: abs >= 1_000_000 ? 2 : 0
  }).format(Math.floor(n));
}
export function eraName(y, s) {
  if (y < -8000) return "Early human settlement";
  if (y < -4000) return "Neolithic communities";
  if (y < -1000) return "Early agricultural societies";
  if (y < 500) return "Ancient civilizations";
  if (y < 1450) return "Medieval world";
  if (y < 1750) return "Renaissance and early science";
  if (y < 1900) return "Industrial transformation";
  if (y < 2025) return "Modern world";
  if (y < 2150) return "Early automation";
  if (y < 2400) return "Advanced machine age";
  if (s.machineTakeover) return "Machine-led civilization";
  if (s.spaceflight) return "Interplanetary civilization";
  if (s.ai) return "Post-human technological era";
  return "Distant future";
}
export function save(s) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(s)); return true; }
  catch { return false; }
}
export function load() {
  try {
    const v = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!v || typeof v.year !== "number" || !Array.isArray(v.tech) || !Array.isArray(v.resolved)) return null;
    return { ...initialState(), ...v, choices: { ...initialState().choices, ...(v.choices || {}) } };
  } catch { return null; }
}
