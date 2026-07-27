# Prompt 1 — Implement the web prototype

Paste this prompt into AI Studio after:

1. Importing this project.
2. Copying all supplied assets into `public/assets`.
3. Registering them in `src/assets/asset-manifest.json`.
4. Completing `GAME_SPEC.md`.

---

Read the complete repository before changing code.

Implement the game described in `GAME_SPEC.md` inside the existing project.
The repository structure and porting conventions are mandatory.

## Scope

- Small portrait mobile mechanic prototype.
- Exactly 20 levels.
- At most two obstacle types.
- Focus only on the core mechanic.
- No effects and no decorative animation.
- Keep the implementation small enough to port to Unity in one working day.

## Asset rules

- Use only assets already supplied under `public/assets`.
- Access assets only through IDs registered in
  `src/assets/asset-manifest.json`.
- Do not draw gameplay or UI assets with CSS.
- Do not use Canvas, inline SVG, CSS gradients, clip-path, emoji, Base64 images
  or remote image URLs.
- CSS may only control layout, sizing, visibility, tint and interaction states.
- If an asset is missing, show the existing magenta placeholder with the exact
  asset ID. Do not invent a replacement.
- At the end, report all used asset IDs and all missing asset IDs.

## Code rules

- Keep gameplay state and rules independent from React rendering.
- Put core state transitions in `src/core`.
- Keep level content only in `src/level/levels.json`.
- Keep shared constants only in `src/data/game-config.json`.
- Use normalized coordinates from 0 to 1.
- Keep stable entity IDs.
- Do not hide gameplay rules inside React event handlers or CSS.
- Preserve the level selector, restart control and Unity data exporter.
- Avoid event buses, dependency injection, unnecessary interfaces and
  production-scale architecture.

## Level rules

- First make one correct playable level.
- Move that level into the JSON schema.
- Then create exactly 20 levels.
- Introduce no more than two obstacle types.
- Every level must have an explicit win condition and be completable.

Before finishing:

1. Run `npm run build`.
2. Fix every TypeScript and audit error.
3. Play the first, middle and final level.
4. Confirm that Export Unity Data downloads a valid ZIP.
5. Summarize files changed, asset IDs used, missing assets and any porting risk.
