"use client";

import { useRef, useState } from "react";
import { type Archetype } from "./content";
import { FlowIcon } from "./flow-icon";
import { SmartDemo } from "./smart-demo";
import styles from "./journey.module.css";

const journeys = {
  guest: { destination: "Guía del hotel", start: 0 },
  menu: { destination: "Carta digital", start: 1 },
  store: { destination: "Catálogo de la tienda", start: 0 },
} as const;

export function CustomerJourney({ archetype }: { archetype: Archetype }) {
  const journey = journeys[archetype];
  const [access, setAccess] = useState<"NFC" | "QR" | null>(null);
  const [opened, setOpened] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(journey.start);
  const activation = useRef<HTMLButtonElement>(null);
  const notification = useRef<HTMLButtonElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  function activate(method: "NFC" | "QR") {
    setAccess(method);
    setOpened(false);
    setActiveIndex(journey.start);
    requestAnimationFrame(() => notification.current?.focus());
  }

  function openPreview() {
    setOpened(true);
    requestAnimationFrame(() => preview.current?.focus());
  }

  function reset() {
    setAccess(null);
    setOpened(false);
    requestAnimationFrame(() => activation.current?.focus());
  }

  return (
    <div className={styles.journey} data-sector={archetype}>
      <ol className={styles.flow} aria-label="Cómo funciona">
        <li aria-current={!access ? "step" : undefined}><FlowIcon name="tap" /><span>Acerca el celular</span></li>
        <li aria-current={access && !opened ? "step" : undefined}><FlowIcon name="open" /><span>Abre el enlace</span></li>
        <li aria-current={opened ? "step" : undefined}><FlowIcon name={archetype} /><span>{journey.destination}</span></li>
      </ol>

      {!opened && (
        <div className={styles.simulator}>
          <div className={styles.stage} data-active={Boolean(access)} aria-hidden="true">
            <div className={styles.piece}><FlowIcon name={access === "QR" ? "qr" : "piece"} /></div>
            <span className={styles.signal}><FlowIcon name="tap" /></span>
            <div className={styles.phone}><FlowIcon name={access ? "open" : "phone"} /></div>
          </div>
          <div className={styles.controls}>
            {!access ? (
              <>
                <button ref={activation} className={styles.primary} type="button" onClick={() => activate("NFC")}><FlowIcon name="tap" /> Simular toque NFC</button>
                <button className={styles.secondary} type="button" onClick={() => activate("QR")}><FlowIcon name="qr" /> Simular QR</button>
              </>
            ) : (
              <button ref={notification} className={styles.notification} type="button" onClick={openPreview}>
                <FlowIcon name="open" />
                <span><small>{access === "NFC" ? "Notificación NFC" : "Enlace del QR"}</small><strong>Abrir {journey.destination.toLowerCase()}</strong></span>
                <FlowIcon name="arrow" />
              </button>
            )}
          </div>
        </div>
      )}

      {opened && (
        <div ref={preview} tabIndex={-1} className={styles.preview} aria-label={journey.destination}>
          <SmartDemo archetype={archetype} activeIndex={activeIndex} onModuleChange={setActiveIndex} />
          <button className={styles.secondary} type="button" onClick={reset}>Volver a probar</button>
        </div>
      )}
    </div>
  );
}
