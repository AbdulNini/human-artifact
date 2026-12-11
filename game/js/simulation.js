import { clamp } from "./state.js";
import { TECHS, PROJECTS, DECISIONS } from "./data.js";

export function addHistory(s, text) {
  s.history.unshift({ year: s.year, text });
  s.history = s.history.slice(0, 60);
}
export function has(s, id) { return s.tech.includes(id); }

export function carryingCapacity(s) {
  let capacity = s.settlement ? 10_000_000 : 5_000_000;
  if (has(s, "agriculture")) capacity = 1_000_000_000;
  if (has(s, "irrigation")) capacity = 3_000_000_000;
  if (has(s, "institutions")) capacity = 6_000_000_000;
  if (has(s, "steam")) capacity = 10_000_000_000;
  if (has(s, "electricity")) capacity = 15_000_000_000;
  if (has(s, "biotech")) capacity = 30_000_000_000;
  if (has(s, "ai")) capacity = 100_000_000_000;
  if (has(s, "spaceflight")) capacity = 250_000_000_000;
  capacity *= 0.35 + clamp(s.environment, 0, 100) / 100 * 0.65;
  capacity *= 1 + Math.min(2.5, Math.sqrt(Math.max(0, s.infrastructure)) * 0.12);
  return Math.max(100, capacity);
}

export function decisionInterval(s) {
  if (has(s, "ai") || has(s, "computing")) return 15;
  if (has(s, "steam") || has(s, "electricity")) return 35;
  if (has(s, "institutions") || has(s, "writing")) return 100;
  if (has(s, "agriculture")) return 250;
  return 700;
}

export function researchCapacity(s) {
  let rate = 0.16 + Math.log10(Math.max(10, s.population)) * 0.07;
  if (has(s, "writing")) rate += 0.18;
  if (has(s, "institutions")) rate += 0.2;
  if (has(s, "scientific_method")) rate += 0.45;
  if (has(s, "computing")) rate += 0.7;
  return rate;
}

export function availableTech(s) {
  return TECHS.filter(t => !has(s, t.id) && !s.projects.some(p => p.tech === t.id) && t.requires.every(r => has(s, r)) && s.knowledge >= t.cost && s.year >= historicalWindow(t.id));
}
function historicalWindow(id) {
  const windows = {
    agriculture: -9000, pottery: -7000, irrigation: -5000, writing: -3500,
    metallurgy: -3500, iron: -1500, institutions: -500, mathematics: -500,
    printing: 1300, scientific_method: 1500, steam: 1700, electricity: 1850,
    combustion: 1870, computing: 1930, internet: 1960, biotech: 1970,
    ai: 2000, robotics: 2020, fusion: 2030, spaceflight: 1950,
    machine_society: 2100
  };
  return windows[id] ?? -10000;
}

export function startResearch(s, id) {
  const t = TECHS.find(x => x.id === id);
  if (!t || !availableTech(s).some(x => x.id === id) || s.projects.some(p => p.tech === id)) return false;
  s.projects.push({ id: s.nextProjectId++, name: t.name, desc: t.desc, tech: id, progress: 0, duration: Math.max(20, t.years), kind: "research", cost: t.cost });
  s.knowledge = Math.max(0, s.knowledge - t.cost);
  addHistory(s, `Research begins: ${t.name}. The work will require sustained effort.`);
  return true;
}

export function startProject(s, key) {
  const p = PROJECTS[key];
  if (!p || s.projects.some(x => x.key === key || (p.tech && x.tech === p.tech)) || s.materials < p.cost) return false;
  s.materials -= p.cost;
  s.projects.push({ id: s.nextProjectId++, key, name: p.name, desc: p.desc, tech: p.tech, progress: 0, duration: p.duration, kind: "project" });
  return true;
}

function completeProject(s, p) {
  if (p.tech && !has(s, p.tech)) {
    s.tech.push(p.tech);
    const t = TECHS.find(x => x.id === p.tech);
    addHistory(s, `${t?.name ?? p.name} has been established. ${t?.desc ?? ""}`);
    if (p.tech === "agriculture") s.agriculture = true;
    if (p.tech === "writing") s.writing = true;
    if (p.tech === "metallurgy" || p.tech === "iron") s.metallurgy = true;
    if (p.tech === "scientific_method") s.science = true;
    if (p.tech === "steam") s.industry = true;
    if (p.tech === "electricity") s.electricity = true;
    if (p.tech === "computing") s.computing = true;
    if (p.tech === "ai") s.ai = true;
    if (p.tech === "spaceflight") s.spaceflight = true;
    if (p.tech === "machine_society") s.machineAgency = Math.max(s.machineAgency, 45);
  } else {
    addHistory(s, `${p.name} is complete. Its infrastructure is now part of the civilization.`);
  }
  if (p.key === "shelters") s.settlement = true;
  if (p.key === "governance") s.infrastructure += 1;
}

function foodYieldPerPerson(s) {
  let yieldRate = 1.02;
  if (has(s, "stone_tools")) yieldRate += 0.06;
  if (has(s, "fire")) yieldRate += 0.025;
  if (has(s, "agriculture")) yieldRate += 0.24;
  if (has(s, "pottery")) yieldRate += 0.035;
  if (has(s, "irrigation")) yieldRate += 0.16;
  if (has(s, "steam")) yieldRate += 0.04;
  if (has(s, "biotech")) yieldRate += 0.22;
  if (has(s, "ai")) yieldRate += 0.08;
  return yieldRate;
}

function updatePopulation(s, foodRatio, capacity) {
  const previous = s.population;
  let rate = 0.0005;
  if (has(s, "agriculture")) rate = 0.0015;
  if (has(s, "institutions")) rate = 0.002;
  if (has(s, "steam")) rate = 0.006;
  if (has(s, "electricity")) rate = 0.008;
  if (has(s, "biotech")) rate = 0.006;
  if (has(s, "spaceflight")) rate = 0.004;

  const foodFactor = foodRatio >= 1.02 ? 1 : foodRatio >= 0.9 ? 0.65 : foodRatio >= 0.72 ? 0.25 : 0;
  const socialFactor = 0.45 + s.stability / 180;
  const ecologyFactor = 0.35 + s.environment / 155;
  const density = Math.max(0, 1 - previous / capacity);
  const births = previous * rate * density * foodFactor * socialFactor * ecologyFactor;

  let losses = 0;
  if (foodRatio < 0.72) losses += previous * (0.001 + (0.72 - foodRatio) * 0.012);
  if (s.environment < 12) losses += previous * 0.0008;
  if (s.stability < 12) losses += previous * 0.0006;
  if (previous > capacity) losses += previous * Math.min(0.02, (previous / capacity - 1) * 0.002);
  s.population = Math.max(0, previous + births - losses);
}

function updateEcosystem(s, capacity) {
  const density = s.population / Math.max(1, capacity);
  const agricultureImpact = has(s, "agriculture") ? 0.0018 : 0;
  const irrigationImpact = has(s, "irrigation") ? 0.0008 : 0;
  const industryImpact = has(s, "steam") ? 0.0032 : 0;
  const energyImpact = has(s, "electricity") ? 0.0012 : 0;
  const urbanImpact = has(s, "computing") ? 0.0006 : 0;
  const densityImpact = Math.max(0, density - 0.55) * 0.012;
  const regeneration = (100 - s.environment) * 0.00018 + Math.min(0.018, s.choices.ecologicalFocus * 0.0015);
  const restoration = s.protectedLand ? 0.003 : 0;
  const change = regeneration + restoration - agricultureImpact - irrigationImpact - industryImpact - energyImpact - urbanImpact - densityImpact;
  s.environment = clamp(s.environment + change, 0, 100);
  s.ecologyTrend = change;
}

function historicalDecisionDue(s) {
  return DECISIONS.some(d => !s.resolved.includes(d.id) && s.year >= d.at && d.requires(s));
}

export function tick(s, years) {
  if (historicalDecisionDue(s) || s.yearsSinceDecision >= decisionInterval(s)) return 0;
  let advanced = 0;
  for (let i = 0; i < years && !s.ended; i++) {
    s.year++;
    advanced++;
    s.yearsSinceDecision++;
    s.yearsSinceEvent++;

    const capacity = carryingCapacity(s);
    s.carryingCapacity = capacity;
    const ecologyFactor = 0.55 + s.environment / 220;
    const foodProduction = s.population * foodYieldPerPerson(s) * ecologyFactor;
    const foodConsumption = s.population * 1.0;
    const foodRatio = foodConsumption > 0 ? foodProduction / foodConsumption : 1;
    s.foodRatio = foodRatio;
    s.food = Math.max(0, s.food + foodProduction - foodConsumption);

    let materialYield = 0.018;
    if (has(s, "agriculture")) materialYield += 0.012;
    if (has(s, "metallurgy")) materialYield += 0.025;
    if (has(s, "steam")) materialYield += 0.055;
    if (has(s, "electricity")) materialYield += 0.035;
    if (has(s, "computing")) materialYield += 0.025;
    const materialMaintenance = s.population * (has(s, "steam") ? 0.018 : 0.006);
    s.materials = Math.max(0, s.materials + s.population * materialYield - materialMaintenance);

    const learningMultiplier = 0.28 + (has(s, "writing") ? 0.12 : 0) + (has(s, "scientific_method") ? 0.3 : 0);
    s.knowledge = Math.max(0, s.knowledge + Math.sqrt(Math.max(1, s.population)) * researchCapacity(s) * learningMultiplier * 0.025 + (s.choices.learningFocus ? 0.025 : 0));

    updateEcosystem(s, capacity);
    updatePopulation(s, foodRatio, capacity);

    const foodYears = s.population > 0 ? s.food / s.population : 99;
    const foodStress = foodRatio < 0.78 || foodYears < 0.15;
    const foodComfort = foodRatio > 1.04 && foodYears > 0.4;
    const institutionalSupport = has(s, "institutions") ? 0.008 : has(s, "writing") ? 0.003 : 0;
    const recovery = (62 - s.stability) * 0.0012;
    const foodEffect = foodStress ? -0.06 - Math.max(0, 0.78 - foodRatio) * 0.16 : foodComfort ? 0.012 : 0;
    const ecologyEffect = s.environment < 25 ? -0.025 : s.environment > 75 ? 0.004 : 0;
    s.stability = clamp(s.stability + recovery + foodEffect + ecologyEffect + institutionalSupport, 0, 100);

    for (const p of s.projects) {
      const capacityRate = researchCapacity(s);
      p.progress += p.kind === "research" ? 1 + capacityRate * 0.35 : 1;
    }
    const done = s.projects.filter(p => p.progress >= p.duration);
    for (const p of done) completeProject(s, p);
    s.projects = s.projects.filter(p => p.progress < p.duration);

    if (s.machineAgency > 0 && has(s, "ai")) {
      const autonomyGrowth = has(s, "robotics") ? 0.025 : 0.004;
      s.machineAgency = clamp(s.machineAgency + autonomyGrowth, 0, 100);
    }
    if (has(s, "machine_society") && has(s, "robotics") && s.machineAgency >= 95 && !s.machineTakeover) {
      const safeguards = has(s, "institutions") && s.machineAgency < 100;
      s.machineTakeoverProgress += safeguards ? 0.08 : 0.5;
      if (s.machineTakeoverProgress >= 100) {
        s.machineTakeover = true;
        addHistory(s, "Autonomous machine institutions have taken control of critical infrastructure. A machine-led civilization begins.");
      }
    } else if (s.machineAgency < 95) {
      s.machineTakeoverProgress = Math.max(0, s.machineTakeoverProgress - 0.2);
    }

    const severeFailure = (foodRatio < 0.45 && foodYears < 0.08) || s.environment < 4 || s.stability < 4;
    if (severeFailure) s.collapse++;
    else s.collapse = Math.max(0, s.collapse - 1);
    if (s.collapse > 200) {
      s.ended = true;
      s.endingText = "Food systems, ecological resilience, and social institutions failed to recover. The civilization fragmented and its historical record ends here.";
    }
    if (s.population < 1) {
      s.ended = true;
      s.endingText = "The human population fell below the level needed to sustain a community. The civilization has ended.";
    }

    if (s.year % 10 === 0) {
      if (foodStress) addHistory(s, "Food production is falling behind consumption. The community is drawing down its reserves.");
      if (s.environment < 35) addHistory(s, "Ecosystem health is degraded. Habitat loss and reduced resilience threaten food production.");
      if (s.ecologyTrend > 0.01 && s.environment < 95) addHistory(s, "Restoration and natural regeneration are improving ecosystem health.");
    }

    if (historicalDecisionDue(s) || s.yearsSinceDecision >= decisionInterval(s)) break;
  }
  return advanced;
}
