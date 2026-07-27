# Unity port contract

These rules are the handoff contract between the web prototype and Unity.

## Shared sources of truth

- Mechanic: final `src/core` behavior plus `GAME_SPEC.md`.
- Levels: `src/level/levels.json`.
- Constants: `src/data/game-config.json`.
- Assets: `src/assets/asset-manifest.json` and `public/assets`.

Unity must consume or copy these data files rather than re-authoring them.

## Coordinate system

Web level coordinates:

- Origin: top-left.
- X: 0 at left, 1 at right.
- Y: 0 at top, 1 at bottom.
- Width and height: normalized to the game board.
- Rotation: clockwise degrees in the web view.

The Unity port must explicitly convert coordinates if its chosen Canvas or
world coordinate system differs.

## Asset mapping

- Each entity references a stable `assetId`.
- The same supplied PNG files are used by both runtimes.
- Asset IDs must never be inferred from visual appearance.
- Missing mappings must produce an explicit error or placeholder.
- No supplied asset may be recreated procedurally in Unity.

## Scope limits

- Exactly 20 levels.
- No more than two obstacle types.
- One gameplay scene.
- No effects and no decorative animation.
- No metagame.
- No production architecture.
- No third-party dependency unless approved before porting.

## Behavior parity

The Unity port must match:

- Valid and invalid input.
- Order of state changes.
- Win and lose conditions.
- Restart behavior.
- Next-level behavior.
- All level-specific obstacle behavior.

Pixel-perfect rendering is not required. Mechanic behavior is required.
