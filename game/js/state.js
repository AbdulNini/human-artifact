
export const SAVE_KEY = "humanity-civilization-save-v1";

export function createInitialState() {
  return {
    year: -10000,
    population: 30,
    knowledge: 5,
    food: 55,
    environment: 85,
    stability: 65,
    wealth: 15,
    research: 10,

    technologies: [
      { id: "stone-tools", name: "Stone Tools", icon: "🪨", year: -10000 },
      { id: "fire", name: "Controlled Fire", icon: "🔥", year: -10000 }
    ],

    history: [
      {
        year: -10000,
        text: "A small community begins its journey. The future of humanity is in your hands."
      }
    ],

    recentEvents: [],
    aiStatus: "unexplored",
    collapseYears: 0,
    alive: true,
    decisionsMade: 0
  };
}

export function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

export function formatYear(year) {
  if (year < 0) {
    return `${Math.abs(year).toLocaleString()} BCE`;
  }

  if (year === 0) {
    return "1 BCE";
  }

  return `${year.toLocaleString()} CE`;
}

export function getEra(year) {
  if (year < -4000) return "Stone Age";
  if (year < 500) return "Ancient World";
  if (year < 1500) return "Middle Ages";
  if (year < 1750) return "Renaissance";
  if (year < 1945) return "Industrial Age";
  if (year < 2025) return "Modern Age";
  return "Future Age";
}

export function saveState(state) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("Could not save the game:", error);
    return false;
  }
}

export function loadState() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);

    if (!saved) return null;

    const state = JSON.parse(saved);

    if (
      typeof state.year !== "number" ||
      typeof state.population !== "number" ||
      !Array.isArray(state.technologies) ||
      !Array.isArray(state.history)
    ) {
      return null;
    }

    return state;
  } catch (error) {
    console.error("Could not load the saved game:", error);
    return null;
  }
}
