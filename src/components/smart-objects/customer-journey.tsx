"use client";

import Image from "next/image";
import { useState } from "react";
import { sectors, type Archetype } from "./content";
import { SmartDemo } from "./smart-demo";
import styles from "./journey.module.css";

type JourneyAction = { action: string; outcome: string; benefit: string; module: number };

const journeys = {
  guest: {
    scene: "Un huésped acaba de llegar a su habitación.",
    goal: "Acerca el celular a la pieza de noche para encontrar los servicios del hotel.",
    imageAlt: "Un huésped acerca su celular a una pieza NFC en la habitación del hotel",
    action: "Simular consulta de reserva",
    outcome: "El huésped encuentra el canal directo del hotel para consultar su próxima estadía.",
    benefit: "El hotel recibe la consulta en su propio canal de reservas.",
    alternate: { action: "Simular acceso al Wi-Fi", outcome: "El huésped abre la información de la estadía y encuentra el nombre de la red y la clave de muestra.", benefit: "Recepción puede actualizar las instrucciones en un solo lugar.", module: 0 },
    module: 2,
  },
  menu: {
    scene: "Una persona se sienta a comer.",
    goal: "Acerca el celular a la pieza de mesa para abrir la carta y revisar un plato.",
    imageAlt: "Un comensal acerca el celular a la pieza NFC de su mesa",
    action: "Simular consulta de un plato",
    outcome: "La persona encuentra la descripción del plato y puede consultar al equipo por ingredientes o alérgenos.",
    benefit: "El restaurante puede mantener las descripciones y la carta bilingüe al día.",
    alternate: { action: "Simular consulta de reserva", outcome: "El comensal encuentra los horarios y el canal de reservas para volver con su grupo.", benefit: "El restaurante recibe la consulta en su canal de reservas.", module: 3 },
    module: 1,
  },
  store: {
    scene: "Una viajera descubre una pieza en la vitrina.",
    goal: "Acerca el celular al objeto del mostrador para ver la colección y encontrar el canal de compra.",
    imageAlt: "Una clienta acerca el celular a una pieza NFC en el mostrador de una tienda",
    action: "Simular consulta de envío",
    outcome: "La viajera encuentra cómo consultar disponibilidad y coordinar un envío al volver a su ciudad.",
    benefit: "La tienda mantiene un punto de contacto después de la visita.",
    alternate: { action: "Simular exploración de una colección", outcome: "La viajera puede ver otras piezas y conservar el enlace a la colección que descubrió en el local.", benefit: "La tienda puede cambiar la colección destacada según su temporada.", module: 1 },
    module: 2,
  },
} satisfies Record<Archetype, { scene: string; goal: string; imageAlt: string; action: string; outcome: string; benefit: string; module: number; alternate: JourneyAction }>;

export function CustomerJourney({ archetype }: { archetype: Archetype }) {
  const [access, setAccess] = useState<"NFC" | "QR" | null>(null);
  const [outcome, setOutcome] = useState<JourneyAction | null>(null);
  const journey = journeys[archetype];
  const [activeIndex, setActiveIndex] = useState(journey.module);

  return (
    <div className={styles.journey} data-sector={archetype}>
      <ol className={styles.steps} aria-label="Recorrido del cliente">
        <li aria-current={!access ? "step" : undefined}>1. Activar</li>
        <li aria-current={access && !outcome ? "step" : undefined}>2. Explorar</li>
        <li aria-current={outcome ? "step" : undefined}>3. Actuar</li>
      </ol>
      <div className={styles.activation}>
        <div className={styles.scene}>
          <h3>{journey.scene}</h3>
          <p>{journey.goal}</p>
          <div className={styles.buttons}>
            <button type="button" aria-pressed={access === "NFC"} onClick={() => { setAccess("NFC"); setOutcome(null); }}>Simular toque NFC</button>
            <button type="button" aria-pressed={access === "QR"} onClick={() => { setAccess("QR"); setOutcome(null); }}>Simular acceso QR</button>
          </div>
          <p className={styles.caption}>Simulación en pantalla. No requiere NFC ni cámara.</p>
        </div>
        {!access && <figure className={styles.sceneImage}>
          <Image src={`/images/smart-objects/touch-${archetype}.webp`} alt={journey.imageAlt} fill sizes="(min-width: 850px) 52vw, 95vw" />
          <figcaption>Escena conceptual · {sectors[archetype].name}</figcaption>
        </figure>}
      </div>
      <div role="status" className={styles.status}>{access && `Experiencia abierta con ${access}. Explora los módulos de la demo.`}</div>
      {access && (
        <div className={styles.experience}>
          <div className={styles.buttons} role="group" aria-label="Elige qué hacer como cliente">
            {[journey, journey.alternate].map((action) => (
              <button key={action.action} type="button" aria-pressed={outcome?.action === action.action} onClick={() => { setOutcome(action); setActiveIndex(action.module); }}>{action.action}</button>
            ))}
            <button type="button" onClick={() => { setAccess(null); setOutcome(null); setActiveIndex(journey.module); }}>Reiniciar recorrido</button>
          </div>
          <SmartDemo archetype={archetype} activeIndex={activeIndex} onModuleChange={setActiveIndex} />
          {outcome && (
            <div className={styles.outcome} role="status">
              <h4>Lo que ve el cliente</h4>
              <p>{outcome.outcome}</p>
              <h4>Lo que gana el negocio</h4>
              <p>{outcome.benefit}</p>
              <p className={styles.caption}>Resultado de muestra. No se envió ninguna solicitud.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
