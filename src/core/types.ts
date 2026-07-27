export type GameStatus = "playing" | "won" | "lost";
export type EntityKind = "target" | "obstacle" | "decoration";
export type ObstacleType = "lock" | "hazard";

export interface NormalizedTransform {
  x: number;
  y: number;
  width: number;
  height: number;
  rotation?: number;
}

export interface LevelEntity {
  id: string;
  kind: EntityKind;
  assetId: string;
  transform: NormalizedTransform;
  properties?: {
    hitPoints?: number;
    lockedBy?: string;
    obstacleType?: ObstacleType;
    [key: string]: string | number | boolean | undefined;
  };
}

export interface LevelData {
  id: number;
  name: string;
  entities: LevelEntity[];
  metadata?: {
    difficulty?: number;
    notes?: string;
  };
}

export interface RuntimeEntity extends LevelEntity {
  remainingHits: number;
  removed: boolean;
}

export interface GameState {
  levelId: number;
  status: GameStatus;
  entities: RuntimeEntity[];
  moves: number;
  feedback: string;
}

export type GameCommand =
  | {
      type: "TAP_ENTITY";
      entityId: string;
    }
  | {
      type: "RESET_LEVEL";
    };
