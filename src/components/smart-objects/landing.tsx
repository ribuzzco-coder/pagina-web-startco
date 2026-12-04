"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { archetypes, campaignLink, campaigns, sectors, type Archetype, type Campaign } from "./content";
import { LeadForm } from "./lead-form";
import { CustomerJourney } from "./customer-journey";
import styles from "./landing.module.css";

const process = [
  ["Entendemos tu espacio", "Vemos dónde ocurre la interacción y qué necesita hacer tu cliente."],
  ["Diseñamos tu pieza", "Proponemos una forma que encaje con la identidad y el lugar de uso."],
  ["Creamos la experiencia digital", "Organizamos los contenidos y accesos según lo que quieras ofrecer."],
  ["Fabricamos e integramos", "Prototipamos con impresión 3D e incorporamos NFC y un QR de acceso alternativo."],
  ["Conectamos tus canales", "Enlazamos los módulos y probamos su funcionamiento desde el celular."],
  ["Implementamos y actualizamos", "Puedes actualizar el contenido digital conservando la pieza siempre que su enlace siga vigente."],
];

const customization = ["Forma y color", "Logotipo y relieve", "Dimensiones y ubicación", "Funcionalidad y módulos", "Identidad digital e idiomas", "Cantidad de piezas"];

export function SmartObjectsLanding({ campaign, automaticAvailable, initialArchetype }: { campaign: Campaign; automaticAvailable: boolean; initialArchetype?: Archetype }) {
  const [archetype, setArchetype] = useState(initialArchetype ?? "guest");
  const [shareMessage, setShareMessage] = useState("");
  const isCartagena = campaign === "cartagena";
  const config = campaigns[campaign];
  const sector = sectors[archetype];
  const shareUrl = new URL(campaignLink(campaign, archetype), SITE_CONFIG.url).href;

  function selectSector(next: Archetype) {
    setArchetype(next);
    setShareMessage("");
    window.history.replaceState(null, "", campaignLink(campaign, next) + window.location.hash);
  }

  async function share() {
    try {
      if (navigator.share) {
        await navigator.share({ title: `${sector.name}${isCartagena ? " Cartagena" : ""} | RiBuzz`, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setShareMessage("Enlace copiado.");
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setShareMessage(shareUrl);
    }
  }

  return (
    <div className={styles.page}>
      <a href="#soluciones" className={styles.skip}>Saltar a las soluciones</a>
      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" aria-label="RiBuzz, inicio" className={styles.logo}>
            <Image src={SITE_CONFIG.wordmark} alt="RiBuzz" width={110} height={20} />
          </Link>
          <nav aria-label="Smart Objects">
            <a href="#soluciones" className={styles.navDesktop}>Soluciones</a>
            <a href="#experiencia" className={styles.navDesktop}>Ver demo</a>
            <a href="#contacto" className={styles.navCta}>Hablemos <span className={styles.arrow} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <div className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="smart-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Smart Objects <span /> {config.label}</p>
            <h1 id="smart-title">Tu negocio.<br /><em>A un toque<br className={styles.desktopBreak} /> de distancia.</em></h1>
            <p className={styles.intro}>{config.hero}</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#soluciones">Prueba la experiencia <span aria-hidden="true">↓</span></a>
              <button type="button" className={styles.secondary} onClick={share}>Compartir <span className={styles.arrow} aria-hidden="true" /></button>
            </div>
            <p className={styles.shareStatus} aria-live="polite">{shareMessage}</p>
          </div>
          <figure className={styles.heroVisual}>
            <Image src="/images/smart-objects/hero-experience.webp" alt="Tres conceptos de piezas NFC para un hotel, un restaurante y una tienda" fill sizes="(min-width: 950px) 54vw, 100vw" preload />
            <figcaption>Concepto de diseño · NFC + QR</figcaption>
          </figure>
        </section>

        <section id="soluciones" className={styles.selector} aria-labelledby="business-title">
          <h2 id="business-title">¿Qué tipo de negocio tienes?</h2>
          <fieldset className={styles.choices}>
            <legend className={styles.srOnly}>Elige tu tipo de negocio</legend>
            {archetypes.map((option) => (
              <label key={option} className={styles.choice}>
                <input type="radio" name="smart-archetype" value={option} checked={option === archetype} onChange={() => selectSector(option)} />
                <span className={styles.choiceContent}>
                  <strong>{sectors[option].choice}</strong><small>{sectors[option].name}</small>
                </span>
                <span className={styles.arrow} aria-hidden="true" />
              </label>
            ))}
          </fieldset>
        </section>

        <section id="experiencia" className={styles.section} aria-labelledby="demo-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>Experiencia digital</p>
              <h2 id="demo-title">Vive la experiencia como cliente.</h2>
            </div>
            <div>
              <p>Simula el acceso y recorre la experiencia que abriría tu cliente. Cambia de negocio para probar otra escena.</p>
              <a className={styles.textLink} href="#contacto">{sector.cta} <span className={styles.arrow} aria-hidden="true" /></a>
            </div>
          </div>
          <CustomerJourney key={archetype} archetype={archetype} />
        </section>

        <section className={styles.section} aria-labelledby="object-title">
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>{sector.name} · Diseño físico</p>
              <h2 id="object-title">{sector.title}</h2>
            </div>
            <div>
              <p>{sector.value}</p>
              {isCartagena && <p>{sector.local}</p>}
            </div>
          </div>
          <div className={styles.concepts}>
            {sector.concepts.map(([title, description], index) => (
              <figure key={title} className={styles.concept}>
                <div className={styles.conceptImage}>
                  <Image src={`/images/smart-objects/${archetype}-${index + 1}.webp`} alt={title} fill sizes="(min-width: 950px) 33vw, (min-width: 650px) 45vw, 95vw" />
                </div>
                <figcaption><h3>{title}</h3><p>{description}</p></figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.fine}>Conceptos de diseño. Definimos la forma y la integración NFC con cada negocio.</p>
          <p className={styles.placement}>{sector.placement}</p>
        </section>

        <section className={styles.section} aria-labelledby="portfolio-title">
          <p className={styles.eyebrow}>Portafolio RiBuzz</p>
          <h2 id="portfolio-title">{sector.portfolio.length ? "Experiencias digitales en uso." : "Prueba la carta de muestra."}</h2>
          {sector.portfolio.length ? (
            <>
              <p className={styles.fine}>Explora los biolinks y canales publicados. Se abren en otra pestaña.</p>
              <ul className={styles.portfolio}>
                {sector.portfolio.map((item) => (
                  <li key={item.path}>
                    <Link href={item.path} target="_blank" rel="noopener" prefetch={false}>
                      <div className={styles.portfolioImage}><Image src={item.image} alt="" fill sizes="(min-width: 950px) 25vw, 45vw" /></div>
                      <span>{item.name} <span className={styles.arrow} aria-hidden="true" /></span>
                    </Link>
                  </li>
                ))}
              </ul>
            </>
          ) : <p>La carta interactiva es una demostración con datos ficticios. <a className={styles.textLink} href="#experiencia">Explorar la demo</a></p>}
          <Link className={styles.real} href="/nfc#proyectos-llaveros" target="_blank" rel="noopener" prefetch={false}>
            <Image src="/images/nfc-projects/llaveros-nfc-armario-de-suenos.jpg" width={120} height={88} alt="" />
            <span><strong>Armario de Sueños</strong><small>Ver proyecto real de llaveros NFC</small></span>
          </Link>
        </section>

        <section className={styles.section} aria-labelledby="process-title">
          <p className={styles.eyebrow}>Cómo funciona</p>
          <h2 id="process-title">De tu espacio al celular.</h2>
          <ol className={styles.process}>
            {process.map(([title, detail]) => <li key={title}><h3>{title}</h3><p>{detail}</p></li>)}
          </ol>
        </section>

        <section className={styles.personal} aria-labelledby="personal-title">
          <div>
            <p className={styles.eyebrow}>Personalización</p>
            <h2 id="personal-title">Una pieza con tu identidad.</h2>
            <p>Revisamos los acabados, las condiciones de uso y los tiempos después de validar el diseño para fabricación.</p>
          </div>
          <ul>{customization.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        </section>

        <LeadForm source={campaign} archetype={archetype} interests={sector.interests} automaticAvailable={automaticAvailable} />
      </div>
      <footer className={styles.footer}>
        <Link href="/">RiBuzz</Link>
        <Link href={campaignLink(isCartagena ? "smart-objects" : "cartagena")}>{isCartagena ? "Smart Objects" : "Campaña Cartagena"}</Link>
        <Link href="/politica-de-privacidad">Privacidad</Link>
      </footer>
    </div>
  );
}
