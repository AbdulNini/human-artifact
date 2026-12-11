# Humanity — Civilization Simulator

A self-contained browser game for the Human Artifact website. The current simulation uses a fresh v5 save key so old, unbalanced saves are not reused. It uses plain HTML, CSS, and JavaScript modules. No server, API key, subscription, or build step is required.

## Run it
Upload the complete `game` folder to the root of your GitHub Pages repository. The entry point is `game/index.html`, so the game will be available at:

`https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/game/`

For local testing, use VS Code Live Server or another local static server. ES modules generally do not work when opening the HTML file directly with `file://`.

## Included
- Canvas-drawn illustrated settlement that changes with the civilization's development.
- Historical technology prerequisites and long-running research projects.
- One-time historical decisions stored in the save.
- Population growth tied to food security, technology, ecosystem health, and carrying capacity.
- Food, materials, and knowledge respond to production, consumption, and investment; none has an arbitrary 150-unit ceiling.
- Ecosystem health affects food yields, carrying capacity, recovery, and the illustrated world.
- Long-term primitive, agricultural, industrial, AI, and machine-led futures.
- Time advancement pauses automatically at major historical and recurring decisions; you must choose before continuing.
- Local browser autosave with a new save key (`humanity-simulator-v5`).

## Design note
This is a deterministic, simplified historical sandbox, not a scholarly reconstruction or a forecast. Historical time windows are used as plausibility constraints; technologies still require prerequisites, knowledge, and project completion. Future developments are speculative.
