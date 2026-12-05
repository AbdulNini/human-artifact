
import {
  createInitialState,
  loadState,
  saveState,
  formatYear,
  getEra,
  clamp
} from "./state.js";

import {
  advanceYears,
  applyEffects,
  unlockAvailableTechnologies
} from "./simulation.js";

import {
  getNextDecision,
  rememberDecision
} from "./decision-system.js";

import {
  renderWorld,
  formatPopulation
} from "./world-renderer.js";

let state = loadState() || createInitialState();
let currentDecision = null;

const $ = id => document.getElementById(id);

function addHistory(text) {
  state.history.unshift({
    year: state.year,
    text
  });

  state.history = state.history.slice(0, 60);
}

function updateStat(id, value, suffix = "%") {
  $(id).textContent = `${Math.round(value)}${suffix}`;
}

function updateMeter(id, value) {
  $(id).style.width = `${clamp(value)}%`;
}

function updateStats() {
  $("population-stat").textContent = formatPopulation(state.population);

  $("population-note").textContent =
    state.population < 100
      ? "A small community"
      : state.population < 10000
        ? "A growing settlement"
        : state.population < 1000000
          ? "A large population"
          : "A major civilization";

  updateStat("knowledge-stat", state.knowledge);
  updateStat("food-stat", state.food);
  updateStat("environment-stat", state.environment);
  updateStat("stability-stat", state.stability);
  updateStat("wealth-stat", state.wealth);

  updateMeter("food-meter", state.food);
  updateMeter("environment-meter", state.environment);
  updateMeter("stability-meter", state.stability);
  updateMeter("wealth-meter", state.wealth);

  $("era-name").textContent = getEra(state.year);
  $("year-display").textContent = formatYear(state.year);
  $("event-date").textContent = formatYear(state.year);
}

function renderTechnology() {
  const container = $("technology-list");
  container.replaceChildren();

  $("technology-count").textContent =
    `${state.technologies.length} discovered`;

  if (state.technologies.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-tech";
    empty.textContent = "No major technologies discovered yet.";
    container.appendChild(empty);
    return;
  }

  const technologies = [...state.technologies].reverse();

  for (const tech of technologies) {
    const item = document.createElement("div");
    item.className = "tech-item";

    const icon = document.createElement("span");
    icon.className = "tech-icon";
    icon.textContent = tech.icon;

    const info = document.createElement("div");

    const name = document.createElement("strong");
    name.textContent = tech.name;

    const date = document.createElement("small");
    date.textContent = `Discovered ${formatYear(tech.year)}`;

    info.append(name, date);
    item.append(icon, info);
    container.appendChild(item);
  }
}

function renderHistory() {
  const container = $("history-list");
  container.replaceChildren();

  if (state.history.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-history";
    empty.textContent = "Your civilization's story will appear here.";
    container.appendChild(empty);
    return;
  }

  for (const entry of state.history.slice(0, 15)) {
    const item = document.createElement("div");
    item.className = "history-entry";

    const year = document.createElement("span");
    year.className = "history-year";
    year.textContent = formatYear(entry.year);

    const description = document.createElement("span");
    description.className = "history-text";
    description.textContent = entry.text;

    item.append(year, description);
    container.appendChild(item);
  }
}

function renderDecision() {
  if (!state.alive) {
    currentDecision = null;

    $("decision-status").textContent = "Civilization collapsed";
    $("event-category").textContent = "END OF CIVILIZATION";
    $("event-title").textContent = "The future is uncertain";
    $("event-description").textContent =
      "Your civilization can no longer sustain itself. Its history remains recorded.";

    $("choices").replaceChildren();
    return;
  }

  currentDecision = getNextDecision(state);

  // Display a message when there are no available decisions.
  if (!currentDecision) {
    $("decision-status").textContent = "No decisions available";
    $("event-category").textContent = "CIVILIZATION";
    $("event-title").textContent = "A period of stability";
    $("event-description").textContent =
      "Your civilization continues to develop. Advance time to encounter new events.";

    $("choices").replaceChildren();
    return;
  }

  $("decision-status").textContent = "Awaiting your decision";
  $("event-category").textContent = currentDecision.category;
  $("event-title").textContent = currentDecision.title;
  $("event-description").textContent = currentDecision.description;

  const choices = $("choices");
  choices.replaceChildren();

  currentDecision.choices.forEach((choice, index) => {
    const button = document.createElement("button");
    button.className = "choice-button";

    const title = document.createElement("strong");
    title.textContent = `${index + 1}. ${choice.title}`;

    const description = document.createElement("span");
    description.textContent = choice.description;

    button.append(title, description);

    button.addEventListener("click", () => {
      chooseOption(index);
    });

    choices.appendChild(button);
  });
}

function renderAll() {
  updateStats();
  renderWorld(state);
  renderTechnology();
  renderHistory();
  renderDecision();
  updateControls();
}

function updateControls() {
  document.querySelectorAll(".time-button").forEach(button => {
    button.disabled = !state.alive;
  });

  $("restart-button").disabled = false;
}

function saveGame() {
  const saved = saveState(state);

  $("save-status").textContent = saved
    ? "Progress saved"
    : "Save unavailable";
}

function chooseOption(index) {
  if (!state.alive || !currentDecision) return;

  const choice = currentDecision.choices[index];

  if (!choice) return;

  const eventTitle = currentDecision.title;
  const choiceTitle = choice.title;
  const eventId = currentDecision.id;

  applyEffects(state, choice.effects);
  rememberDecision(state, eventId);

  state.decisionsMade += 1;

  addHistory(`${eventTitle}: ${choiceTitle}.`);

  // Check whether the decision has unlocked any new technology.
  // AI unlocking is also handled inside simulation.js.
  unlockAvailableTechnologies(state);

  // Record the player's decision to invest in AI.
  if (
    choice.effects &&
    choice.effects.aiStatus === "developing"
  ) {
    addHistory(
      "Your civilization has committed to developing artificial intelligence."
    );
  }

  renderAll();
  saveGame();
}

function advanceTime(years) {
  if (!state.alive) return;

  const result = advanceYears(state, years);

  if (result.yearsPassed > 0) {
    addHistory(
      `Time advances by ${result.yearsPassed.toLocaleString()} years.`
    );
  }

  if (result.milestones.length > 0) {
    for (const tech of result.milestones) {
      addHistory(
        `${tech.name} changes the course of civilization.`
      );
    }
  }

  if (!state.alive) {
    addHistory(
      "The civilization collapses after years of severe environmental, social, or resource crises."
    );

    showCollapse();
  }

  renderAll();
  saveGame();
}

function showCollapse() {
  $("collapse-message").textContent =
    `Your civilization lasted until ${formatYear(state.year)}. ` +
    "Severe conditions made it impossible for society to continue. " +
    "You can begin again and make different choices.";

  $("collapse-overlay").classList.remove("hidden");
}

function restartGame() {
  const confirmed = window.confirm(
    "Start a new civilization? Your current saved progress will be replaced."
  );

  if (!confirmed) return;

  state = createInitialState();
  currentDecision = null;

  $("collapse-overlay").classList.add("hidden");

  renderAll();
  saveGame();
}

// Time advancement buttons.
document.querySelectorAll(".time-button").forEach(button => {
  button.addEventListener("click", () => {
    const years = Number(button.dataset.years);

    if (Number.isFinite(years) && years > 0) {
      advanceTime(years);
    }
  });
});

// Restart buttons.
$("restart-button").addEventListener("click", restartGame);
$("restart-overlay").addEventListener("click", restartGame);

// Clear civilization history.
$("clear-history").addEventListener("click", () => {
  state.history = [];

  renderHistory();
  saveGame();
});

// Initial setup.
renderAll();
saveGame();

// Show the collapse screen if the saved civilization has collapsed.
if (!state.alive) {
  showCollapse();
}
