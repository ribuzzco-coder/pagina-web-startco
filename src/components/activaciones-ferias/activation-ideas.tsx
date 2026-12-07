"use client";

import { useState } from "react";
import { FlowIcon } from "@/components/smart-objects/flow-icon";
import { SITE_CONFIG } from "@/lib/site-config";
import styles from "./fair.module.css";

const ideas = [
  { goal: "Atraer al stand", mechanic: "Ruleta de beneficios", entry: "Gira desde el QR del stand.", decision: "Dosificamos premios según el inventario y el presupuesto.", next: "Invita a conocer el catálogo con permiso por email." },
  { goal: "Facilitar la primera compra", mechanic: "Raspa y gana", entry: "Raspa en el celular para revelar un beneficio.", decision: "Definimos vigencia y cómo se redime en feria o en la tienda.", next: "Envía el código y un enlace a la colección, con permiso." },
  { goal: "Motivar la recompra", mechanic: "Regalo para clientes", entry: "Participa desde el empaque o un enlace después de comprar.", decision: "Definimos quién participa y qué beneficio conviene ofrecer.", next: "Continúa por email o WhatsApp si autorizó ese canal." },
  { goal: "Conocer preferencias", mechanic: "Quiz con recomendación", entry: "Responde unas preguntas sobre lo que buscas.", decision: "Relacionamos cada respuesta con una colección o producto.", next: "Comparte la recomendación y, con permiso, da seguimiento." },
] as const;

export function ActivationIdeas() {
  const [index, setIndex] = useState(0);
  const idea = ideas[index];
  const contact = new URL(SITE_CONFIG.whatsappUrl);
  contact.searchParams.set("text", `Hola, RiBuzz. Quiero diseñar una activación para ${idea.goal.toLowerCase()}. Me interesa explorar: ${idea.mechanic}.`);

  return (
    <section id="dinamicas" className={styles.ideas} aria-labelledby="ideas-title">
      <div className={styles.ideasIntro}>
        <h2 id="ideas-title">Elige un objetivo.<br />Ve una posible dinámica.</h2>
        <p>Así aterrizamos la idea antes de construirla.</p>
      </div>
      <fieldset className={styles.goals}>
        <legend>¿Qué quieres lograr?</legend>
        {ideas.map(({ goal }, option) => (
          <label key={goal} className={styles.goal}>
            <input type="radio" name="fair-goal" checked={option === index} onChange={() => setIndex(option)} />
            <span>{goal}</span>
          </label>
        ))}
      </fieldset>
      <div className={styles.ideaCard}>
        <div aria-live="polite" aria-atomic="true">
          <h3>{idea.mechanic}</h3>
          <dl>
            <div><dt>Participación</dt><dd>{idea.entry}</dd></div>
            <div><dt>Qué definimos juntos</dt><dd>{idea.decision}</dd></div>
            <div><dt>Después del juego</dt><dd>{idea.next}</dd></div>
          </dl>
        </div>
        <a className={styles.textLink} href={contact.href}>Hablar de esta idea <FlowIcon name="open" /></a>
      </div>
    </section>
  );
}
