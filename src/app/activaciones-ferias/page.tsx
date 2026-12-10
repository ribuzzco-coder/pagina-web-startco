import Image from "next/image";
import Link from "next/link";
import { FairActivationLab } from "@/components/activaciones-ferias/fair-activation-lab";
import { FlowIcon } from "@/components/smart-objects/flow-icon";
import styles from "@/components/activaciones-ferias/fair.module.css";
import { JourneyDiagram } from "@/components/ui/journey-diagram";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";
import { fairActivationPath } from "@/lib/smart-objects-paths";

const cover = "/images/activaciones-ferias/stand.webp";
const social = "/images/activaciones-ferias/social.jpg";
const baseMetadata = createPageMetadata({
  title: "RiBuzz diseña activaciones para ferias",
  description: "Conoce cómo RiBuzz diseña dinámicas para marcas de e-commerce, desde la idea y las reglas hasta el juego digital en feria y su seguimiento.",
  path: fairActivationPath,
});

export const metadata = {
  ...baseMetadata,
  openGraph: { ...baseMetadata.openGraph, images: [{ url: social, width: 1200, height: 630, alt: "Demostración de una activación digital en un stand de feria" }] },
  twitter: { ...baseMetadata.twitter, images: [social] },
};

const cases = [
  {
    name: "Bionda y Mora",
    description: "Raspa y gana de feria para una marca de calzado.",
    image: "/images/biondaymora/site/campaign-mobile.jpg",
    href: "/biondaymora/regalo",
  },
  {
    name: "Nuna Amautta",
    description: "Experiencia de registro y regalos para una marca de moda.",
    image: "/images/nunaamautta/nov-2025/nuna-nov-2025-3.jpg",
    href: "/nunaamautta/regalo",
  },
];

const digitalProjects = [
  {
    name: "KYND",
    description: "Vitrina digital de moda para explorar colecciones y canales de compra.",
    image: "/images/brand-landings/kynd/hero-striped-top.jpg",
    href: "/kynd",
  },
  {
    name: "Fiammata",
    description: "Landing de joyería artesanal con colecciones y contacto directo.",
    image: "/images/fiammata/rotar-1.webp",
    href: "/fiammata",
  },
  {
    name: "Arkos Wear",
    description: "Caso de investigación y propuesta para la página de inicio de una tienda de moda.",
    image: "/portafolio-comercial/assets/arkos-home-capture.webp",
    href: "/proyectos/arkos-wear",
  },
];

function ProjectCards({ projects, threeColumns = false }: { projects: typeof cases; threeColumns?: boolean }) {
  return (
    <ul className={threeColumns ? styles.digitalCases : undefined}>
      {projects.map(({ name, description, image, href }) => (
        <li key={href}>
          <Link href={href} target="_blank" rel="noopener noreferrer" prefetch={false} aria-label={`${name}, abrir proyecto en otra pestaña`}>
            <div className={styles.caseImage}>
              <Image src={image} fill sizes={threeColumns ? "(min-width: 850px) 33vw, 100vw" : "(min-width: 640px) 50vw, 100vw"} alt="" />
            </div>
            <div className={styles.caseCopy}>
              <div><h4>{name}</h4><p>{description}</p></div>
              <FlowIcon name="open" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

const stages = [
  { icon: "store", title: "Definimos el objetivo", copy: "Acordamos a quién quieres llegar y qué debería pasar después de la feria." },
  { icon: "tap", title: "Diseñamos la dinámica", copy: "Elegimos la mecánica, los premios, sus probabilidades y las reglas de redención." },
  { icon: "qr", title: "Construimos y probamos", copy: "Creamos la experiencia con tu marca y probamos el acceso por QR o NFC." },
  { icon: "open", title: "Conectamos el seguimiento", copy: "Con el permiso de cada persona, preparamos el flujo de email o WhatsApp y definimos qué medir." },
] as const;

export default function FairActivationsPage() {
  const contact = new URL(SITE_CONFIG.whatsappUrl);
  contact.searchParams.set("text", "Hola, RiBuzz. Quiero preparar una activación digital para mi marca en una feria.");

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#dinamicas">Saltar a las dinámicas</a>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Link className={styles.logo} href="/" aria-label="RiBuzz, inicio">
            <Image src={SITE_CONFIG.wordmark} alt="RiBuzz" width={110} height={20} />
          </Link>
          <nav aria-label="Activaciones para ferias">
            <a className={styles.processNav} href="#como-trabajamos">Cómo trabajamos</a>
            <a className={styles.casesNav} href="#casos">Casos</a>
            <Link className={styles.headerCta} href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Link>
          </nav>
        </div>
      </header>

      <div className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="fair-title">
          <div className={styles.heroCopy}>
            <p className={styles.overline}>RiBuzz · Estrategia y tecnología comercial</p>
            <h1 id="fair-title">Diseñamos dinámicas <em>para tu feria.</em></h1>
            <p className={styles.intro}>Convierte visitas al stand en contactos para tu e-commerce con juegos digitales y seguimiento por email o WhatsApp.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Link>
              <a className={styles.textLink} href="#demo">Probar una demo</a>
            </div>
          </div>
          <figure className={styles.heroJourney}>
            <div className={`${styles.photo} ${styles.heroPhoto}`}>
              <Image src={cover} fill sizes="(min-width: 850px) 45vw, 95vw" alt="Concepto de una activación NFC en un stand de feria" preload />
            </div>
            <figcaption>
              <JourneyDiagram label="Recorrido de la activación" steps={[
                { icon: "qr", label: "Escanea" },
                { icon: "gift", label: "Juega" },
                { icon: "message", label: "Recibe su beneficio" },
              ]} />
            </figcaption>
          </figure>
        </section>

        <section id="como-trabajamos" className={styles.process} aria-labelledby="process-title">
          <div className={styles.processCopy}>
            <h2 id="process-title">Así trabajamos contigo</h2>
            <ol>
              {stages.map(({ icon, title, copy }) => (
                <li key={title}>
                  <span className={styles.stageIcon}><FlowIcon name={icon} /></span>
                  <div><h3>{title}</h3><p>{copy}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <FairActivationLab />

        <section className={styles.cases} id="casos" aria-labelledby="cases-title">
          <h2 id="cases-title">Lo que hacemos para marcas</h2>
          <h3 className={styles.caseGroup}>Activaciones de feria</h3>
          <ProjectCards projects={cases} />
          <h3 className={styles.caseGroup}>Páginas y proyectos digitales</h3>
          <ProjectCards projects={digitalProjects} threeColumns />
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">¿Qué activamos en tu próxima feria?</h2>
            <p>Cuéntanos qué vendes, cuándo es la feria y si buscas primeras compras o recompra.</p>
          </div>
          <div className={styles.actions}>
            <Link className={styles.contactCta} href={SITE_CONFIG.diagnosisPath} data-funnel-event="diagnostic_cta">Agendar llamada</Link>
            <a className={styles.textLink} href={contact.href}>Consultar por WhatsApp</a>
          </div>
        </section>
      </div>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <Link href="/">RiBuzz</Link>
          <Link href="/smart-objects">Smart Objects</Link>
          <Link href="/politica-de-privacidad">Privacidad</Link>
        </div>
      </footer>
    </div>
  );
}
