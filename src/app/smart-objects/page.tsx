import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";

import { sectors } from "@/components/smart-objects/content";
import { EcommercePreview } from "@/components/smart-objects/ecommerce-preview";
import { LeadForm } from "@/components/smart-objects/lead-form";
import styles from "@/components/smart-objects/landing.module.css";
import { JourneyDiagram } from "@/components/ui/journey-diagram";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";
import { isSmartObjectsCaptureConfigured } from "@/lib/smart-objects-capture";
import { fairActivationPath, smartObjectsCampaignPaths } from "@/lib/smart-objects-paths";
import { smartObjectsSupabaseAvailable } from "@/lib/smart-objects-supabase";

const cover = "/portafolio-comercial/assets/nfc-kynd-front.png";
const socialImage = "/images/activaciones-ferias/social.jpg";
const baseMetadata = createPageMetadata({
  path: smartObjectsCampaignPaths["smart-objects"],
  title: "Smart Objects para marcas de e-commerce",
  description: "RiBuzz diseña piezas NFC y QR para marcas de moda, joyería y otros productos. Abre una colección, activa un juego de feria o lleva al cliente de vuelta a tu tienda online.",
});

export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [{ url: socialImage, width: 1200, height: 630, alt: "Una pieza NFC en un stand de feria" }] },
  twitter: { ...baseMetadata.twitter, images: [socialImage] },
};

export default async function Page() {
  await connection();
  const automaticAvailable = isSmartObjectsCaptureConfigured() || await smartObjectsSupabaseAvailable();

  return (
    <div className={`${styles.page} ${styles.ecommercePage}`}>
      <a className={styles.skip} href="#experiencia">Saltar a la demostración</a>
      <header className={styles.header}>
        <div className={styles.nav}>
          <Link href="/" className={styles.logo} aria-label="RiBuzz, inicio">
            <Image src={SITE_CONFIG.wordmark} alt="RiBuzz" width={110} height={20} />
          </Link>
          <nav aria-label="Smart Objects">
            <a href="#experiencia" className={styles.navDesktop}>Probar demo</a>
            <Link className={styles.navCta} href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Link>
          </nav>
        </div>
      </header>

      <div className={styles.wrap}>
        <section className={`${styles.hero} ${styles.ecommerceHero}`} aria-labelledby="smart-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>RiBuzz Smart Objects</p>
            <h1 id="smart-title">De un toque <em>a tu tienda online.</em></h1>
            <p className={styles.intro}>Diseñamos piezas NFC y QR para ferias, tiendas y empaques de marcas de moda, joyería y otros productos.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Link>
              <a className={styles.secondary} href="#experiencia">Probar demo <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <figure className={styles.ecommerceCover}>
            <div className={styles.ecommercePhoto}>
              <Image src={cover} alt="Diseño de una pieza NFC con la identidad de KYND" fill sizes="(min-width: 850px) 46vw, 94vw" preload />
            </div>
            <figcaption>
              <span className={styles.coverCaption}>Diseño NFC · KYND</span>
              <JourneyDiagram label="Cómo funciona Smart Objects" steps={[
                { icon: "piece", label: "Pieza a medida" },
                { icon: "tap", label: "Toque o escaneo" },
                { icon: "store", label: "Tienda online" },
              ]} />
            </figcaption>
          </figure>
        </section>

        <EcommercePreview />
        <Link className={styles.previewLink} href={fairActivationPath}>Ver ruletas, raspa y gana y más dinámicas de feria</Link>

        <section className={styles.section} aria-labelledby="portfolio-title">
          <h2 id="portfolio-title">Experiencias digitales publicadas</h2>
          <ul className={styles.portfolio}>
            {sectors.store.portfolio.map(({ name, path, image }) => (
              <li key={path}>
                <Link href={path} target="_blank" rel="noopener" prefetch={false} aria-label={`${name}, abrir en otra pestaña`}>
                  <div className={styles.portfolioImage}><Image src={image} alt="" fill sizes="(min-width: 950px) 20vw, 45vw" /></div>
                  <span>{name}<span className={styles.arrow} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.section} aria-labelledby="booking-title">
          <h2 id="booking-title">¿Qué quieres que pase después del toque?</h2>
          <p>En la llamada definimos dónde colocar la pieza y qué debería abrir.</p>
          <div className={styles.actions}>
            <Link className={styles.primary} href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Link>
          </div>
        </section>

        <details className={styles.writtenContact}>
          <summary>Prefiero enviar mi idea por escrito</summary>
          <LeadForm source="smart-objects" archetype="store" interests={sectors.store.interests} automaticAvailable={automaticAvailable} />
        </details>
      </div>

      <footer className={styles.footer}>
        <Link href="/">RiBuzz</Link>
        <Link href={smartObjectsCampaignPaths.cartagena}>Experiencia NFC Cartagena</Link>
        <Link href="/politica-de-privacidad">Privacidad</Link>
      </footer>
    </div>
  );
}
