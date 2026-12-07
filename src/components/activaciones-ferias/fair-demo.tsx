"use client";

import { useRef, useState } from "react";
import { FairGames } from "./fair-games";
import type { FairGame, FairGameResult } from "./game-content";
import { MerchantPreview } from "./merchant-preview";
import styles from "./fair.module.css";

export function FairDemo({ initialGame }: { initialGame: FairGame }) {
  const [view, setView] = useState<"visitor" | "merchant">("visitor");
  const [result, setResult] = useState<FairGameResult | null>(null);
  const merchantTab = useRef<HTMLButtonElement>(null);

  return (
    <section className={styles.demo} id="demo" aria-labelledby="demo-title">
      <div className={styles.demoHeader}>
        <div>
          <p className={styles.overline}>Feria de diseño · Demo</p>
          <h2 id="demo-title">Casa Marea</h2>
        </div>
        <span className={styles.sample}>Marca ficticia</span>
      </div>
      <div className={styles.switcher} role="group" aria-label="Perspectiva de la demostración">
        <button type="button" aria-controls="demo-visitante" aria-pressed={view === "visitor"} onClick={() => setView("visitor")}>Vista visitante</button>
        <button type="button" ref={merchantTab} aria-controls="demo-marca" aria-pressed={view === "merchant"} onClick={() => setView("merchant")}>Vista marca</button>
      </div>
      <div id="demo-visitante" hidden={view !== "visitor"}>
        <FairGames initialGame={initialGame} onResult={setResult} onReset={() => setResult(null)} />
        {result && <button className={styles.demoNext} type="button" onClick={() => { setView("merchant"); merchantTab.current?.focus(); }}>Ver qué recibe la marca <span aria-hidden="true">→</span></button>}
      </div>
      <div id="demo-marca" hidden={view !== "merchant"}>
        <MerchantPreview result={result} />
      </div>
      <p className={styles.demoNote}>Simulación sin premios reales, captura de datos ni envíos.</p>
    </section>
  );
}
