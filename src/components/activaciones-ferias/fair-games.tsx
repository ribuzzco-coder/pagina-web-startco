import { useEffect, useRef, useState, type PointerEvent } from "react";
import { FlowIcon } from "@/components/smart-objects/flow-icon";
import styles from "./fair-games.module.css";

type Game = "ruleta" | "raspa";

export type FairGameResult = { game: Game; reward: string };

type FairGamesProps = {
  onResult: (result: FairGameResult) => void;
  onReset?: () => void;
};

const segments = [
  { label: "10%", reward: "10% de descuento" },
  { label: "Envío", reward: "Envío gratis" },
  { label: "15%", reward: "15% de descuento" },
  { label: "Regalo", reward: "Regalo sorpresa" },
  { label: "10%", reward: "10% de descuento" },
  { label: "Envío", reward: "Envío gratis" },
];

const anglePerSegment = 360 / segments.length;
const scratchColumns = 12;
const scratchRows = 7;
const scratchCells = Array.from({ length: scratchColumns * scratchRows }, (_, index) => index);
const scratchThreshold = 30;

function randomSegment() {
  return Math.floor(Math.random() * segments.length);
}

export function FairGames({ onResult, onReset }: FairGamesProps) {
  const [game, setGame] = useState<Game>("ruleta");
  const [rotation, setRotation] = useState(0);
  const [turning, setTurning] = useState(false);
  const [scratched, setScratched] = useState<Set<number>>(() => new Set());
  const [reward, setReward] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scratchMarks = useRef(new Set<number>());
  const scratchRevealed = useRef(false);

  useEffect(() => {
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, []);

  function reset(nextGame: Game) {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    scratchMarks.current = new Set();
    scratchRevealed.current = false;
    setGame(nextGame);
    setTurning(false);
    setScratched(new Set());
    setReward(null);
    onReset?.();
  }

  function reveal(nextReward: string) {
    setReward(nextReward);
    onResult({ game, reward: nextReward });
  }

  function spin() {
    if (timer.current !== null || reward) return;
    const index = randomSegment();
    const target = (360 - (index + 0.5) * anglePerSegment) % 360;
    const remaining = (target - (rotation % 360) + 360) % 360;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTurning(true);
    setRotation(rotation + 5 * 360 + remaining);
    timer.current = setTimeout(() => {
      timer.current = null;
      setTurning(false);
      reveal(segments[index].reward);
    }, reducedMotion ? 0 : 1600);
  }

  function revealScratch() {
    if (scratchRevealed.current) return;
    scratchRevealed.current = true;
    reveal(segments[randomSegment()].reward);
  }

  function scratch(event: PointerEvent<HTMLDivElement>) {
    if (scratchRevealed.current) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const column = Math.floor((event.clientX - rect.left) * scratchColumns / rect.width);
    const row = Math.floor((event.clientY - rect.top) * scratchRows / rect.height);
    const marks = scratchMarks.current;

    for (let y = Math.max(0, row - 1); y <= Math.min(scratchRows - 1, row + 1); y += 1) {
      for (let x = Math.max(0, column - 1); x <= Math.min(scratchColumns - 1, column + 1); x += 1) {
        marks.add(y * scratchColumns + x);
      }
    }

    setScratched(new Set(marks));
    if (marks.size >= scratchThreshold) revealScratch();
  }

  return (
    <div className={styles.games}>
      <div className={styles.choices} role="group" aria-label="Elige un juego">
        <button
          type="button"
          aria-pressed={game === "ruleta"}
          onClick={() => { if (game !== "ruleta") reset("ruleta"); }}
        >
          Ruleta
        </button>
        <button
          type="button"
          aria-pressed={game === "raspa"}
          onClick={() => { if (game !== "raspa") reset("raspa"); }}
        >
          Raspa y gana
        </button>
      </div>

      {game === "ruleta" ? (
        <div className={styles.wheelStage} aria-hidden="true">
          <span className={styles.pointer} />
          <div className={styles.wheel} style={{ transform: `rotate(${rotation}deg)` }}>
            {segments.map(({ label }, index) => (
              <span
                key={index}
                className={styles.segment}
                style={{ transform: `rotate(${(index + 0.5) * anglePerSegment}deg)` }}
              >
                <span>{label}</span>
              </span>
            ))}
            <span className={styles.hub}><span /></span>
          </div>
        </div>
      ) : (
        <div
          className={styles.scratchStage}
          onPointerDown={(event) => {
            if (event.button !== 0 || reward) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            scratch(event);
          }}
          onPointerMove={(event) => {
            if (event.currentTarget.hasPointerCapture(event.pointerId)) scratch(event);
          }}
        >
          <div className={styles.scratchMessage} aria-hidden="true">
            <span className={styles.sparkle} />
            <strong>{reward ?? "Descubre tu premio"}</strong>
          </div>
          {!reward && (
            <div className={styles.scratchLayer} aria-hidden="true">
              {scratchCells.map((index) => (
                <span key={index} className={scratched.has(index) ? styles.scratchMark : undefined} />
              ))}
              {scratched.size === 0 && <span className={styles.scratchHint}>Raspa aquí</span>}
            </div>
          )}
        </div>
      )}

      <div className={styles.playArea}>
        <p className={styles.result} role="status">
          {reward ? <>Tu premio de muestra <strong>{reward}</strong></> : turning ? "Girando la ruleta…" : null}
        </p>
        <button
          type="button"
          className={styles.playButton}
          disabled={turning}
          onClick={reward ? () => reset(game) : game === "ruleta" ? spin : revealScratch}
        >
          {reward ? "Volver a jugar" : game === "ruleta" ? "Girar ruleta" : "Revelar premio"}
          <FlowIcon name="arrow" />
        </button>
      </div>
    </div>
  );
}
