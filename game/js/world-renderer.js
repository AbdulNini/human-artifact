
import { getEra } from "./state.js";

const TREE_EMOJI = ["🌳", "🌲", "🌴"];

function getBuildings(state) {
  const era = getEra(state.year);
  const population = state.population;
  const has = id => state.technologies.some(tech => tech.id === id);

  let buildings = [];

  if (era === "Stone Age") {
    buildings = ["🛖", "🛖", "🔥", "🪵", "🛖", "🪨"];
  } else if (era === "Ancient World") {
    buildings = ["🏠", "🏠", "🏛️", "🏺", "🌾", "🏠", "🏛️"];
  } else if (era === "Middle Ages") {
    buildings = ["🏠", "🏘️", "🏰", "⛪", "🌾", "🏠", "🏘️"];
  } else if (era === "Renaissance") {
    buildings = ["🏘️", "🏛️", "🏠", "🏰", "🌾", "🏘️", "🏛️"];
  } else if (era === "Industrial Age") {
    buildings = ["🏭", "🏘️", "🏠", "🚂", "🏭", "🏘️", "🏭"];
  } else if (era === "Modern Age") {
    buildings = ["🏢", "🏠", "🏬", "🏭", "🏫", "🏥", "🏢"];
  } else {
    buildings = ["🏙️", "🏢", "🧪", "🏥", "🛰️", "🏙️", "🏫"];
  }

  if (has("agriculture")) buildings.push("🌾", "🌾");
  if (has("universities")) buildings.push("🎓");
  if (has("computers")) buildings.push("💻");
  if (has("artificial-intelligence")) buildings.push("🤖");

  const extraBuildings = Math.min(
    22,
    Math.floor(Math.log10(Math.max(1, population)) * 4)
  );

  for (let i = 0; i < extraBuildings; i++) {
    buildings.push(buildings[i % buildings.length]);
  }

  return buildings;
}

function getWorldDescription(state) {
  const era = getEra(state.year);

  if (era === "Stone Age") {
    return {
      title: "A new beginning",
      caption: "A small settlement beside the wilderness",
      buildings: "A few shelters and a campfire"
    };
  }

  if (era === "Ancient World") {
    return {
      title: "The first settlements",
      caption: "Farms, homes, and growing communities",
      buildings: "A developing village"
    };
  }

  if (era === "Middle Ages") {
    return {
      title: "A growing society",
      caption: "Towns, workshops, and centers of learning",
      buildings: "A medieval town"
    };
  }

  if (era === "Renaissance") {
    return {
      title: "An age of discovery",
      caption: "New ideas are transforming the landscape",
      buildings: "A developing city"
    };
  }

  if (era === "Industrial Age") {
    return {
      title: "The industrial revolution",
      caption: "Factories and machines reshape daily life",
      buildings: "An industrial city"
    };
  }

  if (era === "Modern Age") {
    return {
      title: "The modern world",
      caption: "Connected cities and advanced infrastructure",
      buildings: "A modern city"
    };
  }

  return {
    title: "The future of humanity",
    caption: "A new era of technology and possibility",
    buildings: "A future civilization"
  };
}

export function renderWorld(state) {
  const world = document.getElementById("world");
  if (!world) return;

  world.replaceChildren();

  const buildings = getBuildings(state);
  const description = getWorldDescription(state);

  const buildingPositions = [
    12, 13, 14, 15, 16, 17, 18, 22, 23, 24,
    25, 26, 27, 28, 32, 33, 34, 35, 36, 37,
    38, 42, 43, 44, 45, 46, 47, 48
  ];

  const treePositions = [
    0, 2, 5, 7, 9, 19, 20, 29, 30, 39,
    40, 49
  ];

  for (let i = 0; i < 50; i++) {
    const tile = document.createElement("div");
    tile.className = "world-tile";

    if (buildingPositions.includes(i) && buildings.length > 0) {
      const buildingIndex = buildingPositions.indexOf(i) % buildings.length;
      tile.classList.add("building");
      tile.textContent = buildings[buildingIndex];
    } else if (treePositions.includes(i)) {
      tile.classList.add("tree");
      tile.textContent = TREE_EMOJI[i % TREE_EMOJI.length];
    } else {
      tile.textContent = "";
    }

    world.appendChild(tile);
  }

  document.getElementById("world-title").textContent = description.title;
  document.getElementById("world-caption").textContent = description.caption;
  document.getElementById("world-buildings").textContent = description.buildings;

  document.getElementById("world-population").textContent =
    `${formatPopulation(state.population)} inhabitants`;
}

export function formatPopulation(population) {
  if (population < 1000) {
    return Math.floor(population).toLocaleString();
  }

  if (population < 1000000) {
    return `${(population / 1000).toFixed(1)}K`;
  }

  if (population < 1000000000) {
    return `${(population / 1000000).toFixed(1)}M`;
  }

  return `${(population / 1000000000).toFixed(1)}B`;
}
