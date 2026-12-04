"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { archetypes, campaignLink, campaigns, sectors, type Archetype, type Campaign } from "./content";
import { LeadForm } from "./lead-form";
import { CustomerJourney } from "./customer-journey";
import { FlowIcon } from "./flow-icon";
import styles from "./landing.module.css";

const sectorLabels = { guest: "Hotel", menu: "Restaurante", store: "Tienda" };
const tokenAssets = "/portafolio-comercial/assets";

export function SmartObjectsLanding({ campaign, automaticAvailable, initialArchetype }: { campaign: Campaign; automaticAvailable: boolean; initialArchetype?: Archetype }) {
  const [archetype, setArchetype] = useState(initialArchetype ?? "guest");
  const [shareMessage, setShareMessage] = useState("");
  const [showPrototype, setShowPrototype] = useState(false);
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
            <a href="#experiencia" className={styles.navDesktop}>Ver demo</a>
            <a href="#contacto" className={styles.navCta}>Hablemos <span className={styles.arrow} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <div className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="smart-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Smart Objects <span /> {config.label}</p>
            <h1 id="smart-title">Tu negocio, <em>a un toque.</em></h1>
            <p className={styles.intro}>Una pieza a medida abre tu menú, catálogo o guía del hotel con NFC o QR.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#soluciones">Probar la demo <span aria-hidden="true">↓</span></a>
              <button type="button" className={styles.secondary} onClick={share}>Compartir <span className={styles.arrow} aria-hidden="true" /></button>
            </div>
            <p className={styles.shareStatus} aria-live="polite">{shareMessage}</p>
          </div>
        </section>

        <section id="soluciones" className={styles.selector} aria-labelledby="business-title">
          <h2 id="business-title">Elige tu negocio</h2>
          <fieldset className={styles.choices}>
            <legend className={styles.srOnly}>Elige tu tipo de negocio</legend>
            {archetypes.map((option) => (
              <label key={option} className={styles.choice}>
                <input type="radio" name="smart-archetype" value={option} checked={option === archetype} onChange={() => selectSector(option)} />
                <FlowIcon name={option} />
                <strong>{sectorLabels[option]}</strong>
              </label>
            ))}
          </fieldset>
        </section>

        <section id="experiencia" className={styles.section} aria-labelledby="demo-title">
          <h2 id="demo-title">Pruébalo como cliente</h2>
          <CustomerJourney key={archetype} archetype={archetype} />
        </section>

        <section className={styles.section} aria-labelledby="object-title">
          <h2 id="object-title">Una pieza para tu espacio</h2>
          <div className={styles.concepts}>
            {sector.concepts.map(([title], index) => (
              <figure key={title} className={styles.concept}>
                <div className={styles.conceptImage}>
                  <Image src={`/images/smart-objects/${archetype}-${index + 1}.webp`} alt={title} fill sizes="(min-width: 950px) 33vw, (min-width: 650px) 45vw, 95vw" />
                </div>
                <figcaption><h3>{title}</h3></figcaption>
              </figure>
            ))}
          </div>
          <p className={styles.fine}>Conceptos de diseño · Forma, color y logo a medida.</p>
          <button className={styles.secondary} type="button" aria-expanded={showPrototype} onClick={() => setShowPrototype(!showPrototype)}>
            {showPrototype ? "Ocultar prototipo" : "Ver el token NFC de RiBuzz"}
          </button>
          {showPrototype && (
            <video className={styles.prototype} controls muted playsInline preload="metadata" poster={`${tokenAssets}/nfc-3d-token.jpeg`} aria-label="Prototipo físico NFC de RiBuzz">
              <source src={`${tokenAssets}/nfc-3d-prototype.mp4`} type="video/mp4" />
              <a href={`${tokenAssets}/nfc-3d-prototype.mp4`}>Ver video del prototipo</a>
            </video>
          )}
        </section>

        <section className={styles.section} aria-labelledby="portfolio-title">
          <h2 id="portfolio-title">Proyectos publicados</h2>
          {sector.portfolio.length > 0 && (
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
          )}
          <Link className={styles.real} href="/nfc#proyectos-llaveros" target="_blank" rel="noopener" prefetch={false}>
            <Image src="/images/nfc-projects/llaveros-nfc-armario-de-suenos.jpg" width={120} height={88} alt="" />
            <span><strong>Armario de Sueños</strong><small>Ver proyecto real de llaveros NFC</small></span>
          </Link>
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
