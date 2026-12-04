"use client";

import { useId, useState } from "react";
import { demos, type DemoArchetype, type DemoLocale } from "./demo-content";
import styles from "./smart-demo.module.css";

export function SmartDemo({ archetype }: { archetype: DemoArchetype }) {
  return <DemoPreview key={archetype} archetype={archetype} />;
}

function DemoPreview({ archetype }: { archetype: DemoArchetype }) {
  const panelId = useId();
  const [locale, setLocale] = useState<DemoLocale>("es");
  const [activeIndex, setActiveIndex] = useState(0);
  const demo = demos[archetype][locale];
  const activeModule = demo.modules[activeIndex];
  const spanish = locale === "es";

  return (
    <div className={styles.frame} data-archetype={archetype} lang={locale}>
      <header className={styles.cover}>
        <div className={styles.coverBar}>
          <span className={styles.product}><span aria-hidden="true" />{demo.name}</span>
          <div className={styles.languages} role="group" aria-label={spanish ? "Idioma de la demostración" : "Demo language"}>
            <button type="button" aria-label="Español" aria-pressed={spanish} onClick={() => setLocale("es")}>ES</button>
            <button type="button" aria-label="English" aria-pressed={!spanish} onClick={() => setLocale("en")}>EN</button>
          </div>
        </div>
        <p className={styles.brand}>{demo.brand}</p>
        <p className={styles.tagline}>{demo.tagline}</p>
        <p className={styles.disclosure}>{spanish ? "Demostración interactiva · Marca y datos ficticios" : "Interactive demo · Fictional brand and sample data"}</p>
      </header>
      <div className={styles.interface}>
        <div className={styles.modules} role="group" aria-label={spanish ? "Módulos de la demostración" : "Demo modules"}>
          {demo.modules.map((module, index) => (
            <button
              key={index}
              type="button"
              aria-controls={panelId}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              {module.label}
            </button>
          ))}
        </div>
        <div id={panelId} className={styles.panel} aria-live="polite" aria-atomic="true">
          <h3>{activeModule.heading}</h3>
          <p className={styles.intro}>{activeModule.intro}</p>
          <ul className={styles.entries}>
            {activeModule.entries.map(({ title, description, detail }) => (
              <li key={title}>
                <div>
                  <p className={styles.entryTitle}>{title}</p>
                  <p className={styles.entryDescription}>{description}</p>
                </div>
                {detail && <span className={styles.detail}>{detail}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
