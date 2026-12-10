import Image from "next/image";
import Link from "next/link";
import { connection } from "next/server";

import { HeroTopics } from "@/components/sections/hero-topics";
import { sectors } from "@/components/smart-objects/content";
import { EcommercePreview } from "@/components/smart-objects/ecommerce-preview";
import { FlowIcon } from "@/components/smart-objects/flow-icon";
import { LeadForm } from "@/components/smart-objects/lead-form";
import styles from "@/components/smart-objects/landing.module.css";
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

const productSections = [
  ["experiencia", "Demo"],
  ["que-incluye", "Qué incluye"],
  ["casos", "Casos"],
  ["preguntas", "Preguntas"],
] as const;

const included = [
  { icon: "piece", title: "Una pieza con tu marca", detail: "Diseñamos una etiqueta, tarjeta o pieza de mostrador según dónde se usará." },
  { icon: "phone", title: "Una experiencia para el celular", detail: "Abre tu colección, una guía poscompra o un juego de feria con NFC o QR." },
  { icon: "message", title: "Un siguiente paso", detail: "Lleva a la tienda, a WhatsApp o a un registro con autorización para seguimiento." },
] as const;

const questions = [
  ["¿El cliente necesita instalar algo?", "La experiencia abre en el navegador. Si el teléfono admite NFC, basta acercarlo a la pieza. El QR permite abrirla desde la cámara."],
  ["¿Funciona con mi tienda actual?", "Sí, podemos enlazar una colección, un producto o un canal de compra que ya uses. Si quieres enviar datos a otra herramienta, revisamos cómo conectarla."],
  ["¿Puedo cambiar lo que abre la pieza?", "Podemos configurar un enlace administrable para actualizar el contenido de la experiencia y conservar las piezas que ya instalaste."],
  ["¿Qué datos puedo recopilar?", "Depende de la experiencia. Por ejemplo, en feria puedes pedir email o WhatsApp con autorización. Si solo abres un catálogo, el cliente puede explorarlo sin registrarse."],
  ["¿Puedo empezar por una sola activación?", "Sí. Podemos diseñar un piloto para una feria, una colección o una línea de empaques y acordar cómo medirlo."],
  ["¿Cuánto cuesta y cuánto tarda?", "El alcance depende del diseño físico, la cantidad de piezas y las integraciones. Tras la llamada, validamos fabricación y te proponemos inversión y fechas."],
] as const;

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
            <p className={styles.intro}>Convierte una etiqueta, un empaque o un stand en una entrada a tu tienda, colección o juego de feria.</p>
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
              <HeroTopics label="Explora Smart Objects" topics={[
                { label: "Pieza", icon: "piece", title: "Empieza en el mundo físico", detail: "Una etiqueta, tarjeta o pieza de mostrador lleva tu identidad y abre la experiencia.", href: "#que-incluye", action: "Ver qué incluye" },
                { label: "Toque", icon: "tap", title: "Pruébalo desde el celular", detail: "Simula lo que vería alguien al acercar el teléfono o leer el QR.", href: "#experiencia", action: "Probar la demo" },
                { label: "Después", icon: "repeat", title: "Dale al cliente un motivo para volver", detail: "Una colección, una guía poscompra o un beneficio pueden continuar la visita.", href: "#casos", action: "Ver experiencias publicadas" },
              ]} />
            </figcaption>
          </figure>
        </section>

        <nav aria-label="Recorrido de Smart Objects" className={styles.productNav}>
          {productSections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </nav>

        <EcommercePreview />

        <section id="que-incluye" className={styles.section} aria-labelledby="included-title">
          <h2 id="included-title">Qué recibe tu marca</h2>
          <ul className={styles.productParts}>
            {included.map(({ icon, title, detail }) => (
              <li key={title}>
                <span className={styles.partIcon}><FlowIcon name={icon} /></span>
                <h3>{title}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ul>
          <Link className={styles.previewLink} href={fairActivationPath}>Explorar dinámicas de feria <span aria-hidden="true">↗</span></Link>
        </section>

        <section id="casos" className={styles.section} aria-labelledby="portfolio-title">
          <h2 id="portfolio-title">Experiencias digitales publicadas</h2>
          <ul className={`${styles.portfolio} ${styles.productCases}`}>
            {sectors.store.portfolio.filter(({ path }) => path !== "/furtivo").map(({ name, path, image }) => (
              <li key={path}>
                <Link href={path} target="_blank" rel="noopener" prefetch={false} aria-label={`${name}, abrir en otra pestaña`}>
                  <div className={styles.portfolioImage}><Image src={image} alt="" fill sizes="(min-width: 950px) 25vw, 45vw" /></div>
                  <span>{name}<span className={styles.arrow} aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="preguntas" className={styles.section} aria-labelledby="faq-title">
          <h2 id="faq-title">Antes de empezar</h2>
          <div className={styles.productFaq}>
            {questions.map(([question, answer]) => (
              <details key={question} name="smart-product-faq">
                <summary>{question}<span aria-hidden="true">+</span></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.productBooking}`} aria-labelledby="booking-title">
          <h2 id="booking-title">¿Qué quieres que pase después del toque?</h2>
          <p>En la llamada elegimos el punto de contacto, qué debe abrir y cómo podrías probarlo.</p>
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
