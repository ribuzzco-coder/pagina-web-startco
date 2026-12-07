"use client";

import { useState } from "react";
import { ActivationIdeas } from "./activation-ideas";
import { FairDemo } from "./fair-demo";
import type { FairGame } from "./game-content";
import styles from "./fair.module.css";

export function FairActivationLab() {
  const [demo, setDemo] = useState<{ game: FairGame; revision: number }>({ game: "ruleta", revision: 0 });

  return (
    <>
      <ActivationIdeas onTry={(game) => setDemo(({ revision }) => ({ game, revision: revision + 1 }))} />
      <div className={styles.demoSection}>
        <div>
          <h2>Así se vive en el stand</h2>
          <p>Prueba una dinámica y cambia a la vista de marca para ver el resultado y cómo podrías darle seguimiento.</p>
        </div>
        <FairDemo key={demo.revision} initialGame={demo.game} />
      </div>
    </>
  );
}
