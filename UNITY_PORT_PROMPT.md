# Prompt 2 — Generate the Unity port package

Use this in the same AI Studio conversation only after the final web game and
all 20 levels work correctly.

---

The current web implementation is the final gameplay reference.

Create a new root folder named `UnityPort`. Generate complete Unity C# source
files that reproduce the current game in Unity 2022.3.62f3 LTS.

## Required structure

```text
UnityPort/
├── Runtime/
│   ├── GameController.cs
│   ├── InputController.cs
│   ├── LevelLoader.cs
│   ├── LevelData.cs
│   └── GamePiece.cs
├── Editor/
│   └── PrototypeBuilder.cs
├── Resources/
│   ├── levels.json
│   ├── game-config.json
│   └── asset-manifest.json
└── UNITY_SETUP.md
```

You may use fewer runtime scripts when appropriate, but do not use more than
five without explaining why.

## Unity constraints

- Unity 2D portrait, reference resolution 1080 × 1920.
- One gameplay scene.
- No third-party packages.
- No effects or decorative animation.
- No event bus, dependency injection or production architecture.
- Preserve the exact web mechanic, input, win/lose rules and level behavior.
- Load all 20 levels from JSON; do not hardcode levels in C#.
- Map every asset ID to a supplied Unity Sprite.
- Do not recreate supplied assets procedurally.
- Preserve normalized coordinates and document the Y-axis conversion.

## PrototypeBuilder requirement

`PrototypeBuilder.cs` must add a Unity Editor menu command that automatically:

1. Creates the gameplay scene.
2. Creates the camera and portrait Canvas.
3. Creates the minimum required hierarchy and UI.
4. Creates or configures required prefabs.
5. Adds components and assigns references.
6. Copies or points to JSON data.
7. Reports unresolved asset IDs clearly.
8. Saves the scene and adds it to Build Settings.

Write complete compilable C# files, not pseudocode. Document any step that
cannot be automated in `UNITY_SETUP.md`.
