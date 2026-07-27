import { useMemo, useState } from "react";
import { GameView } from "./game/GameView";
import { gameConfig } from "./data/gameConfig";
import { levels } from "./level/LevelLoader";
import { exportUnityPortData } from "./port/UnityPortExporter";

export default function App() {
  const firstLevelIndex = Math.max(
    0,
    levels.findIndex((level) => level.id === gameConfig.startingLevel)
  );
  const [levelIndex, setLevelIndex] = useState(firstLevelIndex);
  const [sessionKey, setSessionKey] = useState(0);

  const currentLevel = useMemo(() => levels[levelIndex], [levelIndex]);

  function moveLevel(offset: number) {
    setLevelIndex((current) => {
      const next = Math.min(Math.max(current + offset, 0), levels.length - 1);
      return next;
    });
    setSessionKey((current) => current + 1);
  }

  return (
    <main className="app-shell">
      <section className="debug-toolbar" aria-label="Prototype controls">
        <button onClick={() => moveLevel(-1)} disabled={levelIndex === 0}>
          ←
        </button>

        <label>
          Level
          <select
            value={levelIndex}
            onChange={(event) => {
              setLevelIndex(Number(event.target.value));
              setSessionKey((current) => current + 1);
            }}
          >
            {levels.map((level, index) => (
              <option key={level.id} value={index}>
                {level.id}
              </option>
            ))}
          </select>
        </label>

        <button
          onClick={() => setSessionKey((current) => current + 1)}
          aria-label="Restart level"
        >
          Restart
        </button>

        <button className="export-button" onClick={exportUnityPortData}>
          Export Unity Data
        </button>
      </section>

      <GameView
        key={`${currentLevel.id}-${sessionKey}`}
        level={currentLevel}
        onNextLevel={() => moveLevel(1)}
      />
    </main>
  );
}
