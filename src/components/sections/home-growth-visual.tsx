"use client";

import Image from "next/image";
import { useId, useState } from "react";

import styles from "./home-growth-visual.module.css";

const areas = [
  { name: "Estrategia", question: "¿A quién le vendemos primero?", example: "Prioriza a quienes ya conocen el producto y tienen motivos para volver." },
  { name: "Contenido", question: "¿Qué le falta saber para comprar?", example: "Muestra cómo calza el producto y responde las dudas sobre talla." },
  { name: "Pauta", question: "¿Qué anuncio atrae compradores?", example: "Prueba dos mensajes para el mismo producto y compara las compras." },
  { name: "Conversión", question: "¿Dónde se pierde el pedido?", example: "Aclara cambios, envíos y medios de pago antes de llegar al carrito." },
  { name: "Datos", question: "¿Qué conviene ajustar?", example: "Cruza ventas e inversión para decidir qué campaña merece otra prueba." },
] as const;

export function HomeGrowthVisual() {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const area = areas[active];

  return (
    <section className={styles.visual} aria-label="Ejemplo para una marca de producto">
      <div className={styles.stage}>
        <figure className={styles.photo}>
          <Image
            src="/images/biondaymora/site/hero-2026-desktop.jpg"
            alt="Fotografía de campaña de Bionda y Mora"
            fill
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 92vw"
            className={styles.image}
          />
          <figcaption className={styles.credit}>Campaña Bionda y Mora</figcaption>
        </figure>
        <div className={styles.copy} id={panelId} aria-live="polite" aria-atomic="true">
          <h2>{area.question}</h2>
          <p>{area.example}</p>
        </div>
      </div>

      <div className={styles.controls} role="group" aria-label="Explora los frentes de trabajo">
        {areas.map((item, index) => (
          <button
            type="button"
            key={item.name}
            aria-controls={panelId}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
    </section>
  );
}
