import { useEffect, useRef, useState, type PointerEvent } from "react";
import { FlowIcon } from "@/components/smart-objects/flow-icon";
import { fairGames, gameLabels, type FairGame, type FairGameResult } from "./game-content";
import styles from "./fair-games.module.css";

type FairGamesProps = {
  initialGame: FairGame;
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

const combinations = [
  { symbols: ["spark", "spark", "spark"], reward: "15% de descuento" },
  { symbols: ["bag", "bag", "bag"], reward: "Regalo sorpresa" },
  { symbols: ["wave", "wave", "wave"], reward: "Envío gratis" },
  { symbols: ["spark", "wave", "bag"], reward: "10% de descuento" },
] as const;

const quizOptions = [
  { label: "Diseños discretos", collection: "Colección Orilla" },
  { label: "Piezas que destaquen", collection: "Colección Marea" },
] as const;

function ReelSymbol({ name }: { name: (typeof combinations)[number]["symbols"][number] }) {
  if (name === "bag") return <FlowIcon name="store" />;
  const path = name === "spark"
    ? "M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"
    : "M2 10c4 0 4-4 8-4s4 4 8 4c2 0 3-.5 4-1m-20 8c4 0 4-4 8-4s4 4 8 4c2 0 3-.5 4-1";
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round"><path d={path} /></svg>;
}

const anglePerSegment = 360 / segments.length;
const scratchColumns = 12;
const scratchRows = 7;
const scratchCells = Array.from({ length: scratchColumns * scratchRows }, (_, index) => index);
const scratchThreshold = 30;

function randomIndex(length: number) {
  return Math.floor(Math.random() * length);
}

export function FairGames({ initialGame, onResult, onReset }: FairGamesProps) {
  const [game, setGame] = useState<FairGame>(initialGame);
  const [reels, setReels] = useState<(typeof combinations)[number]["symbols"]>(combinations[3].symbols);
  const [quizChoice, setQuizChoice] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [winningSegment, setWinningSegment] = useState<number | null>(null);
  const [turning, setTurning] = useState(false);
  const [scratched, setScratched] = useState<Set<number>>(() => new Set());
  const [reward, setReward] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scratchMarks = useRef(new Set<number>());
  const scratchRevealed = useRef(false);
  const scratchReward = useRef<string | null>(null);
  const [hiddenReward, setHiddenReward] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, []);

  function reset(nextGame: FairGame) {
    if (timer.current !== null) {
      clearTimeout(timer.current);
      timer.current = null;
    }
    scratchMarks.current = new Set();
    scratchRevealed.current = false;
    scratchReward.current = null;
    setHiddenReward(null);
    setQuizChoice(null);
    setWinningSegment(null);
    setReels(combinations[3].symbols);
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
    const index = randomIndex(segments.length);
    const target = (360 - (index + 0.5) * anglePerSegment) % 360;
    const remaining = (target - (rotation % 360) + 360) % 360;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTurning(true);
    setRotation(rotation + 5 * 360 + remaining);
    timer.current = setTimeout(() => {
      timer.current = null;
      setTurning(false);
      setWinningSegment(index);
      reveal(segments[index].reward);
    }, reducedMotion ? 0 : 1600);
  }

  function spinReels() {
    if (timer.current !== null || reward) return;
    const combination = combinations[randomIndex(combinations.length)];
    setTurning(true);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => {
      timer.current = null;
      setReels(combination.symbols);
      setTurning(false);
      reveal(combination.reward);
    }, reducedMotion ? 0 : 1050);
  }

  function getScratchReward() {
    if (scratchReward.current === null) {
      scratchReward.current = segments[randomIndex(segments.length)].reward;
      setHiddenReward(scratchReward.current);
    }
    return scratchReward.current;
  }

  function revealScratch() {
    if (scratchRevealed.current) return;
    scratchRevealed.current = true;
    reveal(getScratchReward());
  }

  function scratch(event: PointerEvent<HTMLDivElement>) {
    if (scratchRevealed.current) return;
    getScratchReward();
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

  const plays = {
    ruleta: { label: "Girar ruleta", run: spin },
    raspa: { label: "Revelar sin raspar", run: revealScratch },
    carretes: { label: "Girar carretes", run: spinReels },
    quiz: { label: "Ver recomendación", run: () => {
      if (quizChoice !== null) reveal(quizOptions[quizChoice].collection);
    } },
    regalo: { label: "Abrir mi regalo", run: () => reveal("Acceso anticipado a la próxima colección") },
  };
  const play = plays[game];

  return (
    <div className={styles.games}>
      <div className={styles.choices} role="group" aria-label="Elige un juego">
        {fairGames.map((option) => (
          <button key={option} type="button" aria-pressed={game === option} onClick={() => {
            if (game !== option) reset(option);
          }}>{gameLabels[option]}</button>
        ))}
      </div>

      {game === "ruleta" && (
        <div className={styles.wheelStage} aria-hidden="true">
          <span className={styles.pointer} />
          <div className={styles.wheel} style={{ transform: `rotate(${rotation}deg)` }}>
            {segments.map(({ label }, index) => (
              <span
                key={index}
                className={styles.segment}
                data-winner={winningSegment === index}
                style={{ transform: `rotate(${(index + 0.5) * anglePerSegment}deg)` }}
              >
                <span>{label}</span>
              </span>
            ))}
            <span className={styles.hub}><span /></span>
          </div>
        </div>
      )}

      {game === "raspa" && (
        <>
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
              <strong>{reward ?? hiddenReward ?? "Descubre tu premio"}</strong>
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
          {!reward && <p className={styles.hint}>{scratched.size ? `Progreso para revelar: ${Math.min(100, Math.round(scratched.size / scratchThreshold * 100))}%` : "Arrastra el dedo para descubrir tu beneficio."}</p>}
        </>
      )}

      {game === "carretes" && (
        <div className={styles.reelStage}>
          <div className={styles.reels} data-spinning={turning} aria-hidden="true">
            {reels.map((symbol, index) => (
              <div key={index} className={styles.reel}>
                {turning ? (
                  <div className={styles.reelStrip}>
                    {combinations[3].symbols.map((item) => <ReelSymbol key={item} name={item} />)}
                  </div>
                ) : <ReelSymbol name={symbol} />}
              </div>
            ))}
          </div>
          <p className={styles.hint}>Tres carretes, una combinación y un beneficio de muestra.</p>
        </div>
      )}

      {game === "quiz" && (
        <fieldset className={styles.quiz} disabled={Boolean(reward)}>
          <legend>¿Qué tipo de piezas buscas?</legend>
          {quizOptions.map(({ label }, index) => (
            <label key={label}>
              <input type="radio" name="fair-quiz" checked={quizChoice === index} onChange={() => setQuizChoice(index)} />
              {label}
            </label>
          ))}
        </fieldset>
      )}

      {game === "regalo" && (
        <div className={styles.giftStage} data-open={Boolean(reward)}>
          <div className={styles.giftIcon} aria-hidden="true"><span /></div>
          <strong>{reward ? "Regalo abierto" : "Un detalle por volver"}</strong>
          <p className={styles.hint}>Ejemplo de un regalo que se abre desde el empaque o un enlace poscompra.</p>
        </div>
      )}

      <div className={styles.playArea}>
        <p className={styles.result} role="status">
          {reward ? <>{game === "quiz" ? "Tu recomendación de muestra" : "Tu beneficio de muestra"} <strong>{reward}</strong></> : turning ? "Girando…" : null}
        </p>
        <button
          type="button"
          className={styles.playButton}
          disabled={turning || (game === "quiz" && quizChoice === null)}
          onClick={reward ? () => reset(game) : play.run}
        >
          {reward ? "Volver a probar" : play.label}
          <FlowIcon name="arrow" />
        </button>
      </div>
    </div>
  );
}
