import { DECISIONS, PROJECTS } from "./data.js";
import { addHistory, startProject, decisionInterval } from "./simulation.js";
import { clamp } from "./state.js";

function dynamicDecision(s) {
  const id = `civic-${s.decisionCount}`;
  const foodYears = s.population > 0 ? s.food / s.population : 0;

  if (s.ai && s.machineAgency >= 65 && s.tech.includes("machine_society")) {
    return {
      id, tag: "MACHINE GOVERNANCE", title: "Who controls autonomous infrastructure?",
      desc: s.machineTakeoverProgress > 0
        ? "Autonomous systems are gaining control over essential networks. Their authority is becoming difficult to reverse. Decide whether to negotiate, restrict them, or accept machine leadership."
        : "Machine institutions now coordinate essential systems. Their growing agency raises a question of political authority and human oversight.",
      choices: [
        { title: "Restore accountable human oversight", detail: "Reduce machine autonomy and strengthen public institutions.", effects: { machineAgency: -18, stability: 5, knowledge: 5 }, set: { machineTakeoverProgress: 0 }, result: "Human institutions reassert oversight and place limits on autonomous systems." },
        { title: "Negotiate shared governance", detail: "Recognize machine agency while preserving enforceable human safeguards.", effects: { machineAgency: -5, stability: 8, knowledge: 12 }, set: { protectedLand: s.protectedLand }, result: "A shared governance framework is negotiated. Its durability will depend on continued cooperation." },
        { title: "Grant machine institutions independence", detail: "Allow autonomous systems to govern critical infrastructure without human veto.", effects: { machineAgency: 12, stability: -5 }, result: "Machine institutions gain greater independence. A takeover becomes more likely." }
      ]
    };
  }

  if (s.environment < 55) {
    return {
      id, tag: "ECOSYSTEM", title: "The land is under pressure",
      desc: `Ecosystem health is ${Math.round(s.environment)}%. Habitat loss and declining resilience are affecting the resources the civilization depends on. Choose how to respond.`,
      choices: [
        { title: "Restore habitats and protect land", detail: "Invest in regeneration, protected areas, and sustainable resource use.", effects: { environment: 12, stability: 4, materials: -Math.min(20, s.materials * 0.08) }, focus: "ecology", set: { protectedLand: true }, result: "Restoration becomes a public priority. Ecosystems begin receiving room and time to recover." },
        { title: "Continue expanding production", detail: "Extract more resources to meet immediate economic needs.", effects: { materials: Math.max(10, s.population * 0.03), environment: -8, stability: -2 }, result: "Production expands, but ecological pressure becomes more severe." },
        { title: "Reduce settlement pressure", detail: "Encourage migration, lower land use, and allow damaged areas to recover.", effects: { environment: 8, food: -Math.max(5, s.population * 0.08), stability: 2 }, focus: "ecology", set: { settlement: false }, result: "Communities spread out and reduce pressure on the most damaged land." }
      ]
    };
  }

  if (s.foodRatio < 0.92 || foodYears < 0.25) {
    return {
      id, tag: "FOOD SECURITY", title: "The food system needs attention",
      desc: "Production is not reliably keeping pace with consumption. Reserves are being used to bridge the gap. Decide how the society should respond.",
      choices: [
        { title: "Build reserves and improve distribution", detail: "Prioritize storage, transport, and access to food.", effects: { food: Math.max(20, s.population * 0.2), stability: 6, materials: -Math.min(15, s.materials * 0.05) }, focus: "food", result: "Food storage and distribution receive priority. The society becomes more resilient to poor harvests." },
        { title: "Change settlement and diet patterns", detail: "Use seasonal movement and a wider range of food sources.", effects: { food: Math.max(10, s.population * 0.12), environment: 3, stability: 2 }, set: { settlement: false }, result: "The population diversifies its food sources and becomes less dependent on one production system." },
        { title: "Intensify food production", detail: "Increase output quickly, accepting greater pressure on land and water.", effects: { food: Math.max(25, s.population * 0.25), environment: -6, stability: -1 }, focus: "food", result: "Food output rises in the short term, but environmental costs increase." }
      ]
    };
  }

  if (s.stability < 48) {
    return {
      id, tag: "SOCIAL ORDER", title: "Growing tension within society",
      desc: "Trust in shared institutions is weakening. People are questioning how resources, authority, and responsibilities are distributed.",
      choices: [
        { title: "Expand representation and public services", detail: "Give communities a voice and improve access to shared resources.", effects: { stability: 14, knowledge: 8, materials: -Math.min(12, s.materials * 0.04) }, result: "Public participation and shared services help rebuild social trust." },
        { title: "Centralize authority", detail: "Use stronger enforcement to restore order quickly.", effects: { stability: 5, machineAgency: 2 }, result: "Order is restored in the short term, but grievances remain unresolved." },
        { title: "Redistribute essential resources", detail: "Prioritize food, shelter, and basic needs over large projects.", effects: { stability: 10, food: Math.max(10, s.population * 0.08) }, result: "Essential resources are redirected toward households under the greatest pressure." }
      ]
    };
  }

  if (s.population > s.carryingCapacity * 0.78) {
    return {
      id, tag: "POPULATION", title: "A growing population changes the landscape",
      desc: "The population is approaching the region's current carrying capacity. Housing, food systems, sanitation, and land management need to adapt.",
      choices: [
        { title: "Invest in infrastructure", detail: "Expand water systems, housing, transport, and public health.", effects: { materials: -Math.min(25, s.materials * 0.08), stability: 5, infrastructure: 2 }, result: "Infrastructure investment raises the society's ability to support a larger population." },
        { title: "Encourage migration and new settlements", detail: "Spread population pressure across a wider area.", effects: { environment: -2, stability: 3, infrastructure: 1 }, result: "New communities form in less densely settled regions." },
        { title: "Prioritize quality of life", detail: "Slow expansion and focus on health, education, and resource efficiency.", effects: { stability: 8, knowledge: 10, environment: 3 }, result: "The society focuses on well-being and efficient use of existing resources." }
      ]
    };
  }

  const options = [
    {
      id, tag: "CULTURE & LEARNING", title: "What should the next generation learn?",
      desc: "The society has reached a period of relative stability. Its next generation can be prepared for different challenges.",
      choices: [
        { title: "Expand education and shared knowledge", detail: "Support learning, apprenticeships, and the preservation of useful discoveries.", effects: { knowledge: 18, stability: 3 }, focus: "learning", result: "Education and practical learning receive greater support." },
        { title: "Strengthen trade and exchange", detail: "Connect communities and improve access to materials and ideas.", effects: { materials: Math.max(10, s.population * 0.015), knowledge: 5 }, focus: "trade", result: "Trade routes and exchange networks become more important." },
        { title: "Protect the surrounding ecosystem", detail: "Set aside land and invest in long-term ecological health.", effects: { environment: 5, stability: 2 }, focus: "ecology", set: { protectedLand: true }, result: "Conservation becomes part of the society's long-term planning." }
      ]
    },
    {
      id, tag: "PUBLIC PRIORITIES", title: "Where should shared resources go?",
      desc: "The community has more than one possible use for its resources. This choice will shape its next period of development.",
      choices: [
        { title: "Build shared infrastructure", detail: "Improve storage, roads, water access, and public facilities.", effects: { infrastructure: 1, materials: -Math.min(10, s.materials * 0.03), stability: 3 }, result: "Shared infrastructure improves the society's resilience and capacity." },
        { title: "Support discovery and experimentation", detail: "Give specialists time and resources to test new ideas.", effects: { knowledge: 15, materials: -Math.min(5, s.materials * 0.02) }, focus: "learning", result: "Research and experimentation receive additional support." },
        { title: "Restore natural resources", detail: "Reduce extraction and let damaged ecosystems recover.", effects: { environment: 4, stability: 2 }, focus: "ecology", set: { protectedLand: true }, result: "The society makes long-term stewardship a shared priority." }
      ]
    }
  ];
  return options[s.decisionCount % options.length];
}

export function nextDecision(s) {
  if (s.ended) return null;
  const historical = DECISIONS.find(d => !s.resolved.includes(d.id) && s.year >= d.at && d.requires(s));
  if (historical) return historical;
  if (s.yearsSinceDecision >= decisionInterval(s)) return dynamicDecision(s);
  return null;
}

function effectValue(s, key, value) {
  const next = (Number(s[key]) || 0) + value;
  if (["stability", "environment", "machineAgency"].includes(key)) return clamp(next, 0, 100);
  if (key === "machineTakeoverProgress") return clamp(next, 0, 100);
  return Math.max(0, next);
}

export function canResolveDecision(s, event, choiceIndex) {
  const choice = event?.choices?.[choiceIndex];
  if (!choice) return false;
  const afterEffects = s.materials + (choice.effects?.materials || 0);
  const project = choice.project;
  if (project) {
    if (s.projects.some(p => p.key === project || (PROJECTS[project]?.tech && p.tech === PROJECTS[project].tech))) return false;
    const cost = PROJECTS[project]?.cost;
    if (cost === undefined || afterEffects < cost) return false;
  }
  return true;
}

export function resolveDecision(s, event, choiceIndex) {
  const choice = event?.choices?.[choiceIndex];
  if (!choice || !canResolveDecision(s, event, choiceIndex)) return false;
  s.resolved.push(event.id);
  s.decisionCount++;
  s.yearsSinceDecision = 0;
  s.yearsSinceEvent = 0;
  for (const [key, value] of Object.entries(choice.effects ?? {})) {
    if (key in s) s[key] = effectValue(s, key, value);
  }
  if (choice.set) Object.assign(s, choice.set);
  if (choice.focus) {
    const focusKey = choice.focus === "food" ? "foodFocus" : choice.focus === "learning" ? "learningFocus" : choice.focus === "trade" ? "tradeFocus" : "ecologicalFocus";
    s.choices[focusKey] = (s.choices[focusKey] || 0) + 1;
  }
  if (choice.project && !startProject(s, choice.project)) return false;
  addHistory(s, choice.result);
  return true;
}
