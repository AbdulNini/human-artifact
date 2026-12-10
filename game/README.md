# Humanity — Civilization Simulator (Remake)

A self-contained browser game using HTML, CSS, Canvas, and JavaScript modules. No API key, paid service, or build step is required.

## Run
Upload the complete `game` folder to the root of your GitHub Pages repository. Open `/game/`. For local testing, use VS Code Live Server; ES modules do not reliably run from `file://`.

## Core simulation
- Food and materials have no arbitrary 150-unit ceiling.
- Food production and consumption are population-based and shown in the interface.
- Population growth responds to food security and carrying capacity.
- Social stability responds to food security, institutions, ecological knowledge, and governance; it does not automatically decline each year.
- Resource costs are checked before a decision is committed.
- The hunter-gatherer path has its own knowledge decisions, seasonal network, carrying capacity, and positive ecological recovery.
- Agricultural and industrial paths unlock additional technologies.
- AI, robotics, and machine institutions can lead to a machine-led takeover if machine agency rises while human control is weak.
- The simulation has no arbitrary year-10,000 end date. Collapse occurs only after sustained severe ecological and social failure or population loss.
- Local autosave uses `humanity-simulator-v4`.

## Notes
This is a deterministic speculative sandbox, not a scholarly reconstruction or a forecast.

## Validation performed on this build
- JavaScript syntax checked for all six game modules.
- Simulated a hunter-gatherer society through 30,000 years without forced technological advancement or automatic collapse.
- Simulated an agricultural society for several millennia.
- Verified food shortages during a prolonged drought and recovery after the drought.
- Verified food and materials can exceed 150 units.
- Verified AI research can complete and the independent-machine decision can trigger a machine-led takeover.
- Verified unaffordable project decisions do not consume resources or mark the decision as completed.
- Checked that every DOM ID used by the main script exists in the HTML.
