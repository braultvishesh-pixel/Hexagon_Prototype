import type {
  GameCommand,
  GameState,
  LevelData,
  RuntimeEntity
} from "./types";

export function createGameState(level: LevelData): GameState {
  return {
    levelId: level.id,
    status: "playing",
    entities: level.entities.map<RuntimeEntity>((entity) => ({
      ...entity,
      remainingHits: Number(entity.properties?.hitPoints ?? 1),
      removed: false
    })),
    moves: 0,
    feedback: "Replace the sample rules with GAME_SPEC.md."
  };
}

function isActiveLock(state: GameState, lockId: string): boolean {
  return state.entities.some(
    (entity) =>
      entity.id === lockId &&
      entity.kind === "obstacle" &&
      entity.properties?.obstacleType === "lock" &&
      !entity.removed
  );
}

function hasRemainingTargets(entities: RuntimeEntity[]): boolean {
  return entities.some((entity) => entity.kind === "target" && !entity.removed);
}

export function reduceGameState(
  state: GameState,
  command: GameCommand
): GameState {
  if (command.type === "RESET_LEVEL" || state.status !== "playing") {
    return state;
  }

  const tappedEntity = state.entities.find(
    (entity) => entity.id === command.entityId && !entity.removed
  );

  if (!tappedEntity) {
    return state;
  }

  if (
    tappedEntity.kind === "target" &&
    typeof tappedEntity.properties?.lockedBy === "string" &&
    isActiveLock(state, tappedEntity.properties.lockedBy)
  ) {
    return {
      ...state,
      moves: state.moves + 1,
      feedback: `Target is locked by ${tappedEntity.properties.lockedBy}.`
    };
  }

  if (
    tappedEntity.kind === "obstacle" &&
    tappedEntity.properties?.obstacleType === "hazard"
  ) {
    return {
      ...state,
      status: "lost",
      moves: state.moves + 1,
      feedback: "Sample hazard tapped."
    };
  }

  const nextEntities = state.entities.map<RuntimeEntity>((entity) => {
    if (entity.id !== command.entityId) {
      return entity;
    }

    if (
      entity.kind === "obstacle" &&
      entity.properties?.obstacleType !== "lock"
    ) {
      return entity;
    }

    const remainingHits = Math.max(0, entity.remainingHits - 1);
    return {
      ...entity,
      remainingHits,
      removed: remainingHits === 0
    };
  });

  const won = !hasRemainingTargets(nextEntities);

  return {
    ...state,
    entities: nextEntities,
    moves: state.moves + 1,
    status: won ? "won" : "playing",
    feedback: won ? "All sample targets cleared." : "Sample command applied."
  };
}
