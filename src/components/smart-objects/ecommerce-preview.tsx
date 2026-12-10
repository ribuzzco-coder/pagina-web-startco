"use client";

import { useState } from "react";
import Image from "next/image";
import { JourneyDiagram } from "@/components/ui/journey-diagram";
import Link from "next/link";

import { fairActivationPath } from "@/lib/smart-objects-paths";
import { FlowIcon } from "./flow-icon";
import styles from "./landing.module.css";

const experiences = [
  {
    label: "Moda",
    piece: "Etiqueta NFC en la prenda",
    title: "Encuentra tu talla",
    detail: "Abre la guía y explora los colores de la colección que acabas de ver.",
    next: "Ver colección",
    result: "La clienta puede continuar la compra online con la referencia que se probó.",
    image: "/images/brand-landings/kynd/hero-striped-top.jpg",
    position: "center 30%",
  },
  {
    label: "Joyería",
    piece: "Tarjeta NFC dentro del estuche",
    title: "Cuida tu pieza",
    detail: "Consulta los cuidados y descubre piezas de la misma colección.",
    next: "Ver piezas para combinar",
    result: "La clienta descubre la colección complementaria desde el empaque.",
    image: "/images/fiammata/rotar-1.webp",
    position: "center",
  },
  {
    label: "Otros productos",
    piece: "Pieza NFC y QR en el stand",
    title: "Gira y descubre tu beneficio",
    detail: "Juega por un beneficio y elige si quieres recibir novedades de la marca.",
    next: "Ver cómo sigue el contacto",
    result: "Con autorización, la marca puede enviar el beneficio por email o WhatsApp.",
    image: "/images/activaciones-ferias/stand.webp",
    position: "center",
  },
] as const;

export function EcommercePreview() {
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(0);
  const item = experiences[selected];

  return (
    <section id="experiencia" className={styles.section} aria-labelledby="preview-title">
      <h2 id="preview-title">Pruébalo como cliente</h2>
      <fieldset className={styles.choices}>
        <legend className={styles.srOnly}>Tipo de marca</legend>
        {experiences.map(({ label }, index) => (
          <label key={label} className={styles.choice}>
            <input type="radio" name="ecommerce-sector" checked={index === selected} onChange={() => { setSelected(index); setStep(0); }} />
            <strong>{label}</strong>
          </label>
        ))}
      </fieldset>
      <div className={styles.demoProgress}>
        <JourneyDiagram label="Pasos de la simulación" activeStep={step} steps={[
          { icon: "tap", label: "Toca" },
          { icon: "phone", label: "Explora" },
          { icon: "repeat", label: "Continúa" },
        ]} />
      </div>
      <div className={styles.ecommercePreview}>
        <div className={styles.ecommercePhoto}>
          <Image key={item.image} src={item.image} alt="" fill sizes="(min-width: 850px) 45vw, 94vw" style={{ objectPosition: item.position }} className={styles.previewFrame} />
        </div>
        <div className={styles.previewCopy}>
          <div aria-live="polite" aria-atomic="true">
            <div key={`${selected}-${step}`} className={styles.previewFrame}>
              <p className={styles.fine}>Simulación · {item.label}</p>
              <h3>{[item.piece, item.title, "Después del toque"][step]}</h3>
              <p>{["Imagina que acercas el celular a la pieza o escaneas su QR.", item.detail, item.result][step]}</p>
            </div>
          </div>
          <button type="button" className={styles.secondary} onClick={() => setStep((step + 1) % 3)}>
            {["Simular toque NFC", item.next, "Volver al inicio"][step]} <FlowIcon name="arrow" />
          </button>
          {selected === 2 && <Link className={styles.previewLink} href={`${fairActivationPath}#demo`}>Jugar en la demo de feria</Link>}
        </div>
      </div>
    </section>
  );
}
