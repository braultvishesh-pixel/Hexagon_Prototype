import manifestJson from "./asset-manifest.json";

export type AssetType = "sprite" | "ui" | "background";

export interface AssetDefinition {
  path: string;
  type: AssetType;
  pivot?: [number, number];
  required?: boolean;
  notes?: string;
}

export interface AssetManifest {
  version: number;
  assets: Record<string, AssetDefinition>;
}

export const assetManifest = manifestJson as unknown as AssetManifest;

export function getAsset(assetId: string): AssetDefinition | undefined {
  return assetManifest.assets[assetId];
}

export function getAssetPath(assetId: string): string | undefined {
  return getAsset(assetId)?.path;
}

export function listMissingAssetIds(assetIds: string[]): string[] {
  return [...new Set(assetIds)].filter((assetId) => !getAsset(assetId));
}
