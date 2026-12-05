
import { clamp, getEra } from "./state.js";

export const TECHNOLOGIES = [
  {
    id: "agriculture",
    name: "Agriculture",
    icon: "🌾",
    year: -9000,
    knowledge: 8
  },
  {
    id: "pottery",
    name: "Pottery",
    icon: "🏺",
    year: -7000,
    knowledge: 10
  },
  {
    id: "irrigation",
    name: "Irrigation",
    icon: "💧",
    year: -4000,
    knowledge: 15
  },
  {
    id: "writing",
    name: "Writing",
    icon: "📜",
    year: -3200,
    knowledge: 18
  },
  {
    id: "bronze",
    name: "Bronze Working",
    icon: "⚒️",
    year: -3000,
    knowledge: 20
  },
  {
    id: "iron",
    name: "Iron Working",
    icon: "⛓️",
    year: -1200,
    knowledge: 25
  },
  {
    id: "universities",
    name: "Universities",
    icon: "🎓",
    year: 1000,
    knowledge: 32
  },
  {
    id: "printing",
    name: "Printing Press",
    icon: "📖",
    year: 1450,
    knowledge: 38
  },
  {
    id: "steam",
    name: "Steam Power",
    icon: "⚙️",
    year: 1760,
    knowledge: 43
  },
  {
    id: "electricity",
    name: "Electricity",
    icon: "💡",
    year: 1880,
    knowledge: 49
  },
  {
    id: "automobiles",
    name: "Automobiles",
    icon: "🚗",
    year: 1900,
    knowledge: 53
  },
  {
    id: "flight",
    name: "Powered Flight",
    icon: "✈️",
    year: 1903,
    knowledge: 55
  },
  {
    id: "computers",
    name: "Computers",
    icon: "💻",
    year: 1940,
    knowledge: 61
  },
  {
    id: "internet",
    name: "The Internet",
    icon: "🌐",
    year: 1980,
    knowledge: 67
  },
  {
    id: "advanced-computing",
    name: "Advanced Computing",
    icon: "🖥️",
    year: 2000,
    knowledge: 73
  },
  {
    id: "biotechnology",
    name: "Advanced Biotechnology",
    icon: "🧬",
    year: 2010,
    knowledge: 76
  },
  {
    id: "space-exploration",
    name: "Advanced Space Exploration",
    icon: "🚀",
    year: 2030,
    knowledge: 82
  },
  {
    id: "artificial-intelligence",
    name: "Artificial Intelligence",
    icon: "🤖",
    year: 0,
    knowledge: 0
  }
];

function hasTechnology(state, id) {
  return state.technologies.some(tech => tech.id === id);
}

export function unlockAvailableTechnologies(state) {
  const unlocked = [];

  // Unlock historical technologies when their requirements are met.
  for (const tech of TECHNOLOGIES) {
    if (tech.id === "artificial-intelligence") continue;
    if (hasTechnology(state, tech.id)) continue;

    if (
      state.year >= tech.year &&
      state.knowledge >= tech.knowledge
    ) {
      state.technologies.push({
        id: tech.id,
        name: tech.name,
        icon: tech.icon,
        year: state.year
      });

      unlocked.push(tech);

      state.history.unshift({
        year: state.year,
        text: `A major breakthrough: ${tech.name} becomes part of human civilization.`
      });
    }
  }

  // AI requires the right technological foundations and player investment.
  const hasComputers = hasTechnology(state, "computers");
  const hasAdvancedComputing = hasTechnology(state, "advanced-computing");
  const hasAI = hasTechnology(state, "artificial-intelligence");

  if (
    state.aiStatus === "developing" &&
    state.year >= 2025 &&
    hasComputers &&
    hasAdvancedComputing &&
    state.knowledge >= 80 &&
    state.research >= 70 &&
    !hasAI
  ) {
    const aiTech = TECHNOLOGIES.find(
      tech => tech.id === "artificial-intelligence"
    );

    state.technologies.push({
      id: aiTech.id,
      name: aiTech.name,
      icon: aiTech.icon,
      year: state.year
    });

    state.history.unshift({
      year: state.year,
      text: "A major milestone: your civilization develops artificial intelligence."
    });

    unlocked.push(aiTech);
  }

  return unlocked;
}

function simulateOneYear(state) {
  state.year += 1;

  const agriculture = hasTechnology(state, "agriculture");
  const irrigation = hasTechnology(state, "irrigation");
  const steam = hasTechnology(state, "steam");
  const electricity = hasTechnology(state, "electricity");
  const computers = hasTechnology(state, "computers");
  const universities = hasTechnology(state, "universities");

  // Food production and population pressure.
  let foodChange = 0.003;

  if (agriculture) foodChange += 0.012;
  if (irrigation) foodChange += 0.008;

  const populationPressure =
    Math.log10(state.population + 1) * 0.0015;

  foodChange -= populationPressure;

  if (state.food < 25) foodChange -= 0.012;
  if (state.food > 85) foodChange -= 0.003;

  state.food = clamp(state.food + foodChange);

  // Population grows when living conditions are reasonable.
  let growth = 0.00045;

  if (state.food < 20) growth -= 0.0009;
  if (state.food < 8) growth -= 0.0012;
  if (state.stability < 25) growth -= 0.0005;
  if (state.environment < 20) growth -= 0.0005;

  if (agriculture) growth += 0.00012;
  if (universities) growth += 0.00004;

  state.population *= Math.max(0.997, 1 + growth);

  // Research and knowledge develop over generations.
  let knowledgeGrowth = 0.008 + state.research * 0.00012;

  if (universities) knowledgeGrowth += 0.002;
  if (computers) knowledgeGrowth += 0.003;

  state.knowledge = clamp(state.knowledge + knowledgeGrowth);

  // The economy gradually develops.
  let wealthGrowth = 0.002;

  if (agriculture) wealthGrowth += 0.001;
  if (steam) wealthGrowth += 0.003;
  if (electricity) wealthGrowth += 0.003;

  if (state.stability < 20) wealthGrowth -= 0.004;
  if (state.food < 10) wealthGrowth -= 0.004;

  state.wealth = clamp(state.wealth + wealthGrowth);

  // Environment responds to population and industrial activity.
  let environmentalChange = -0.0003;

  if (steam) environmentalChange -= 0.0012;
  if (electricity) environmentalChange -= 0.0008;

  if (state.population > 10000) {
    environmentalChange -= 0.0005;
  }

  if (state.environment < 30) {
    environmentalChange -= 0.001;
  }

  state.environment = clamp(
    state.environment + environmentalChange
  );

  // Social stability changes slowly over time.
  let stabilityChange = 0.0005;

  if (state.food < 15) stabilityChange -= 0.003;
  if (state.wealth > 60) stabilityChange += 0.0005;
  if (state.environment < 15) stabilityChange -= 0.001;

  state.stability = clamp(
    state.stability + stabilityChange
  );

  // Scientific research slowly improves with accumulated knowledge.
  state.research = clamp(
    state.research + 0.003 + state.knowledge * 0.00006
  );

  // A civilization in severe crisis may eventually collapse.
  const inCrisis =
    state.food < 1 ||
    state.environment < 2 ||
    state.stability < 2 ||
    state.population < 5;

  if (inCrisis) {
    state.collapseYears += 1;
  } else {
    state.collapseYears = Math.max(
      0,
      state.collapseYears - 2
    );
  }

  if (state.collapseYears >= 25) {
    state.alive = false;
  }

  // Check historical technology milestones.
  unlockAvailableTechnologies(state);
}

export function advanceYears(state, amount) {
  const milestones = [];

  // Remember the starting year to calculate actual years passed.
  const startYear = state.year;

  for (let i = 0; i < amount; i++) {
    if (!state.alive) break;

    const previousCount = state.technologies.length;

    simulateOneYear(state);

    if (state.technologies.length > previousCount) {
      const newTechs = state.technologies.slice(previousCount);

      for (const tech of newTechs) {
        milestones.push(tech);
      }
    }
  }

  // Keep the history from growing without limit.
  state.history = state.history.slice(0, 60);

  return {
    yearsPassed: state.year - startYear,
    milestones,
    era: getEra(state.year),
    alive: state.alive
  };
}

export function applyEffects(state, effects = {}) {
  const numericStats = [
    "population",
    "knowledge",
    "food",
    "environment",
    "stability",
    "wealth",
    "research"
  ];

  for (const stat of numericStats) {
    if (typeof effects[stat] === "number") {
      if (stat === "population") {
        state.population = Math.max(
          1,
          state.population + effects[stat]
        );
      } else {
        state[stat] = clamp(
          state[stat] + effects[stat]
        );
      }
    }
  }

  // Allow decisions to unlock specific technologies.
  if (effects.unlockTechnology) {
    const tech = TECHNOLOGIES.find(
      item => item.id === effects.unlockTechnology
    );

    if (tech && !hasTechnology(state, tech.id)) {
      state.technologies.push({
        id: tech.id,
        name: tech.name,
        icon: tech.icon,
        year: state.year
      });

      state.history.unshift({
        year: state.year,
        text: `${tech.name} is adopted by your civilization.`
      });
    }
  }

  // Update AI development status when a decision changes it.
  if (effects.aiStatus) {
    state.aiStatus = effects.aiStatus;
  }
}
