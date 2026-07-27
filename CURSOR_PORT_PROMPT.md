# Prompt 3 — Cursor integration and repair

Copy the final web project and `UnityPort` into the Unity repository, then use:

---

`WebReference` is the final playable behavior reference.
`UnityPort` is the first-pass native Unity implementation generated from it.

Integrate `UnityPort` into this Unity 2022.3.62f3 project and continue until the
game compiles and runs.

Tasks:

1. Read `GAME_SPEC.md`, the final web state logic and all UnityPort files.
2. Preserve the exact mechanic; do not redesign the game.
3. Run or repair `PrototypeBuilder`.
4. Resolve every compile error and missing reference.
5. Map the supplied PNG assets using `asset-manifest.json`.
6. Load all 20 levels from the shared JSON.
7. Verify the first, middle and final level.
8. Verify win, lose, restart and next-level behavior.
9. Produce an Android build.

Constraints:

- Do not add effects, decorative animation or production systems.
- Do not replace supplied assets with code-generated visuals.
- Do not hardcode level content in C#.
- Avoid new abstractions unless required to make the current mechanic work.
- Prefer one scene and the smallest reliable implementation.

At the end, report:

- Files changed.
- Remaining manual Unity Editor steps.
- Missing assets.
- Levels verified.
- APK output path.
