import configJson from "./game-config.json";

export interface GameConfig {
  gameId: string;
  title: string;
  designWidth: number;
  designHeight: number;
  orientation: "portrait" | "landscape";
  startingLevel: number;
  levelCount: number;
  maxObstacleTypes: number;
  effectsEnabled: boolean;
  animationsEnabled: boolean;
}

export const gameConfig = configJson as GameConfig;
