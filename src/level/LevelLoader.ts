import type { LevelData } from "../core/types";
import levelsJson from "./levels.json";

function validateNormalizedValue(
  value: number,
  fieldName: string,
  levelId: number,
  entityId: string
) {
  if (!Number.isFinite(value) || value < 0 || value > 1) {
    throw new Error(
      `Level ${levelId}, entity ${entityId}: ${fieldName} must be between 0 and 1.`
    );
  }
}

function validateLevels(data: LevelData[]): LevelData[] {
  if (data.length === 0) {
    throw new Error("levels.json must contain at least one level.");
  }

  const levelIds = new Set<number>();

  for (const level of data) {
    if (levelIds.has(level.id)) {
      throw new Error(`Duplicate level id: ${level.id}.`);
    }
    levelIds.add(level.id);

    const entityIds = new Set<string>();
    for (const entity of level.entities) {
      if (entityIds.has(entity.id)) {
        throw new Error(
          `Level ${level.id} contains duplicate entity id: ${entity.id}.`
        );
      }
      entityIds.add(entity.id);

      validateNormalizedValue(
        entity.transform.x,
        "x",
        level.id,
        entity.id
      );
      validateNormalizedValue(
        entity.transform.y,
        "y",
        level.id,
        entity.id
      );
      validateNormalizedValue(
        entity.transform.width,
        "width",
        level.id,
        entity.id
      );
      validateNormalizedValue(
        entity.transform.height,
        "height",
        level.id,
        entity.id
      );
    }
  }

  return data;
}

export const levels = validateLevels(levelsJson as LevelData[]);
