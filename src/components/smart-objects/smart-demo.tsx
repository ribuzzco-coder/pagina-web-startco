"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { demos, type DemoArchetype, type DemoLocale } from "./demo-content";
import styles from "./smart-demo.module.css";

const photos = {
  guest: { cover: "guest-courtyard", entries: [[null, null, null], ["guest-breakfast", "guest-room"], []] },
  menu: { cover: "menu-terrace", entries: [[], ["menu-fish"], [null, "menu-cocktail"], []] },
  store: { cover: "store-interior", entries: [["store-bag", "store-earrings"], ["store-earrings", "store-bag"], []] },
} satisfies Record<DemoArchetype, { cover: string; entries: Array<Array<string | null>> }>;

const demoPhoto = (name: string) => `/images/smart-objects/demo/${name}.webp`;

export function SmartDemo({ archetype, activeIndex, onModuleChange }: {
  archetype: DemoArchetype;
  activeIndex: number;
  onModuleChange: (index: number) => void;
}) {
  const panelId = useId();
  const [locale, setLocale] = useState<DemoLocale>("es");
  const demo = demos[archetype][locale];
  const activeModule = demo.modules[activeIndex];
  const spanish = locale === "es";
  const imagery = photos[archetype];

  return (
    <div className={styles.frame} data-archetype={archetype} lang={locale}>
      <header className={styles.cover}>
        <Image className={styles.coverPhoto} src={demoPhoto(imagery.cover)} alt="" fill sizes="(min-width: 900px) 42vw, 100vw" />
        <div className={styles.coverBar}>
          <span className={styles.product}><span aria-hidden="true" />{demo.name}</span>
          <div className={styles.languages} role="group" aria-label={spanish ? "Idioma de la demostración" : "Demo language"}>
            <button type="button" aria-label="Español" aria-pressed={spanish} onClick={() => setLocale("es")}>ES</button>
            <button type="button" aria-label="English" aria-pressed={!spanish} onClick={() => setLocale("en")}>EN</button>
          </div>
        </div>
        <div className={styles.brandLockup}>
          <p className={styles.brand}>{demo.brand}</p>
          <p className={styles.tagline}>{demo.tagline}</p>
        </div>
        <p className={styles.disclosure}>{spanish ? "Demo · Datos de muestra" : "Demo · Sample data"}</p>
      </header>
      <div className={styles.interface}>
        <div className={styles.modules} role="group" aria-label={spanish ? "Módulos de la demostración" : "Demo modules"}>
          {demo.modules.map((module, index) => (
            <button
              key={index}
              type="button"
              aria-controls={panelId}
              aria-pressed={index === activeIndex}
              onClick={() => onModuleChange(index)}
            >
              {module.label}
            </button>
          ))}
        </div>
        <div id={panelId} className={styles.panel} aria-live="polite" aria-atomic="true">
          <h3>{activeModule.heading}</h3>
          <ul className={styles.entries}>
            {activeModule.entries.map(({ title, description, detail }, index) => {
              const photo = imagery.entries[activeIndex]?.[index];
              return (
                <li key={title}>
                  {photo && <Image className={styles.entryPhoto} src={demoPhoto(photo)} alt="" width={80} height={80} />}
                  <div className={styles.entryCopy}>
                    <p className={styles.entryTitle}>{title}</p>
                    <p className={styles.entryDescription}>{description}</p>
                  </div>
                  {detail && <span className={styles.detail}>{detail}</span>}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}
