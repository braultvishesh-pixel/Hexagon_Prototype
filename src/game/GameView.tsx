import { useReducer } from "react";
import { AssetImage } from "../components/AssetImage";
import { createGameState, reduceGameState } from "../core/GameState";
import type { GameCommand, GameState, LevelData } from "../core/types";

interface GameViewProps {
  level: LevelData;
  onNextLevel: () => void;
}

export function GameView({ level, onNextLevel }: GameViewProps) {
  function reducer(state: GameState, command: GameCommand): GameState {
    if (command.type === "RESET_LEVEL") {
      return createGameState(level);
    }
    return reduceGameState(state, command);
  }

  const [state, dispatch] = useReducer(
    reducer,
    level,
    createGameState
  );

  return (
    <section className="game-frame" aria-label={`Level ${level.id}`}>
      <header className="game-header">
        <strong>Level {level.id}</strong>
        <span className="game-status">
          Moves: {state.moves} · {state.feedback}
        </span>
      </header>

      <div className="game-board">
        {state.entities
          .filter((entity) => !entity.removed)
          .map((entity) => {
            const { transform } = entity;
            const style = {
              left: `${transform.x * 100}%`,
              top: `${transform.y * 100}%`,
              width: `${transform.width * 100}%`,
              height: `${transform.height * 100}%`,
              transform: `translate(-50%, -50%) rotate(${transform.rotation ?? 0}deg)`
            };

            return (
              <button
                key={entity.id}
                className="game-entity"
                style={style}
                data-unity-id={entity.id}
                data-entity-kind={entity.kind}
                data-asset-id={entity.assetId}
                onClick={() =>
                  dispatch({ type: "TAP_ENTITY", entityId: entity.id })
                }
                aria-label={entity.id}
              >
                <AssetImage assetId={entity.assetId} alt={entity.id} />
                {entity.remainingHits > 1 && (
                  <span className="hit-counter">{entity.remainingHits}</span>
                )}
              </button>
            );
          })}
      </div>

      {state.status !== "playing" && (
        <div className="message-panel">
          <div className="message-card">
            <h2>{state.status === "won" ? "Level Complete" : "Try Again"}</h2>
            <p>{state.feedback}</p>
            <button
              onClick={
                state.status === "won"
                  ? onNextLevel
                  : () => dispatch({ type: "RESET_LEVEL" })
              }
            >
              {state.status === "won" ? "Next Level" : "Restart"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
