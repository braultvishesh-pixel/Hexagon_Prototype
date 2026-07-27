import JSZip from "jszip";
import { assetManifest } from "../assets/AssetRegistry";
import { gameConfig } from "../data/gameConfig";
import { levels } from "../level/LevelLoader";

const portSchema = {
  version: 1,
  coordinateSystem: {
    origin: "top-left",
    range: "0..1",
    xDirection: "right",
    yDirection: "down"
  },
  entityFields: {
    id: "Stable entity identifier.",
    kind: "target | obstacle | decoration",
    assetId: "Key in asset-manifest.json.",
    transform: "Normalized x, y, width, height and optional rotation.",
    properties: "Mechanic-specific JSON values."
  }
};

const readme = `UNITY PORT DATA

This package contains data only. Cursor must read the complete web source to
translate GameState.ts and the final mechanic to C#.

Files:
- levels.json: shared level data.
- game-config.json: shared game constants.
- asset-manifest.json: supplied asset IDs and paths.
- port-schema.json: coordinate and field conventions.

Do not recreate supplied assets with code. Map each assetId to the matching
Unity Sprite. Normalized web coordinates use a top-left origin; convert the Y
axis when the Unity implementation uses a bottom-left origin.
`;

export async function exportUnityPortData() {
  const zip = new JSZip();

  zip.file("levels.json", JSON.stringify(levels, null, 2));
  zip.file("game-config.json", JSON.stringify(gameConfig, null, 2));
  zip.file("asset-manifest.json", JSON.stringify(assetManifest, null, 2));
  zip.file("port-schema.json", JSON.stringify(portSchema, null, 2));
  zip.file("README.txt", readme);

  const blob = await zip.generateAsync({ type: "blob" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${gameConfig.gameId || "prototype"}-unity-data.zip`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
