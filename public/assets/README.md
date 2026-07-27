# Supplied assets only

Copy the real production assets into these folders:

- `gameplay/`: primary gameplay pieces.
- `obstacles/`: the one or two obstacle types.
- `ui/`: buttons, panels and icons.
- `backgrounds/`: optional supplied backgrounds.

Then register every file in:

`src/assets/asset-manifest.json`

Rules:

- Use lowercase `snake_case` file names.
- Do not use spaces or suffixes such as `final_final_2`.
- Do not generate replacement art with CSS, Canvas, inline SVG or emoji.
- If an asset is missing, keep the magenta missing-asset placeholder and report
  the missing asset ID.
- The same files should later be copied into the Unity project.
