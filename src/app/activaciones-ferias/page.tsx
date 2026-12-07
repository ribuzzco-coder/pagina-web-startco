import Image from "next/image";
import Link from "next/link";
import { FairDemo } from "@/components/activaciones-ferias/fair-demo";
import { FlowIcon } from "@/components/smart-objects/flow-icon";
import styles from "@/components/activaciones-ferias/fair.module.css";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";
import { fairActivationPath } from "@/lib/smart-objects-paths";

const cover = "/images/activaciones-ferias/stand.webp";
const social = "/images/activaciones-ferias/social.jpg";
const baseMetadata = createPageMetadata({
  title: "Activaciones digitales para ferias",
  description: "Prueba una ruleta o un raspa y gana y descubre cómo conectar tu stand con campañas de primera compra y recompra por email y WhatsApp.",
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

const stages = [
  { icon: "qr", title: "Entra al juego", copy: "Desde un QR o una pieza NFC en el stand." },
  { icon: "tap", title: "Descubre su beneficio", copy: "Ruleta, raspa y gana o un regalo de tu marca." },
  { icon: "open", title: "Da el siguiente paso", copy: "Con su permiso, inicia un flujo de primera compra o recompra." },
] as const;

export default function FairActivationsPage() {
  const contact = new URL(SITE_CONFIG.whatsappUrl);
  contact.searchParams.set("text", "Hola, RiBuzz. Quiero preparar una activación digital para mi marca en una feria.");

  return (
    <div className={styles.page}>
      <a className={styles.skip} href="#demo">Saltar a la demo</a>
      <header className={styles.header}>
        <div className={styles.wrap}>
          <Link className={styles.logo} href="/" aria-label="RiBuzz, inicio">
            <Image src={SITE_CONFIG.wordmark} alt="RiBuzz" width={110} height={20} />
          </Link>
          <nav aria-label="Activaciones para ferias">
            <a className={styles.casesNav} href="#casos">Casos</a>
            <a className={styles.headerCta} href={contact.href}>Hablemos <FlowIcon name="open" /></a>
          </nav>
        </div>
      </header>

      <div className={styles.wrap}>
        <section className={styles.hero} aria-labelledby="fair-title">
          <div className={styles.heroCopy}>
            <p className={styles.overline}>Activaciones para ferias · E-commerce</p>
            <h1 id="fair-title">La feria termina.<br /><em>La relación sigue.</em></h1>
            <p className={styles.intro}>Convierte las visitas a tu stand en oportunidades de primera compra y recompra. Un juego abre la conversación y tu marca puede continuarla por email o WhatsApp, con permiso.</p>
            <div className={styles.actions}>
              <a className={styles.primary} href="#demo">Probar la activación <span aria-hidden="true">↓</span></a>
              <a className={styles.textLink} href="#casos">Ver casos reales</a>
            </div>
          </div>
          <FairDemo />
        </section>

        <section className={styles.process} aria-labelledby="process-title">
          <div className={styles.photo}>
            <Image src={cover} fill sizes="(min-width: 850px) 42vw, 95vw" alt="Ilustración de un visitante acercando su celular a una pieza NFC en un stand" />
          </div>
          <div className={styles.processCopy}>
            <h2 id="process-title">Del stand al siguiente contacto</h2>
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

        <section className={styles.cases} id="casos" aria-labelledby="cases-title">
          <h2 id="cases-title">Activaciones publicadas</h2>
          <ul>
            {cases.map(({ name, description, image, href }) => (
              <li key={href}>
                <Link href={href} target="_blank" rel="noopener noreferrer" prefetch={false} aria-label={`${name}, ver experiencia en otra pestaña`}>
                  <div className={styles.caseImage}>
                    <Image src={image} fill sizes="(min-width: 700px) 50vw, 95vw" alt="" />
                  </div>
                  <div className={styles.caseCopy}>
                    <div><h3>{name}</h3><p>{description}</p></div>
                    <FlowIcon name="open" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.contact} aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">¿Qué activamos en tu próxima feria?</h2>
            <p>Cuéntanos qué vendes, cuándo es la feria y si buscas primeras compras o recompra.</p>
          </div>
          <a className={styles.contactCta} href={contact.href}>Hablar por WhatsApp <FlowIcon name="open" /></a>
        </section>
      </div>

      <footer className={styles.footer}>
        <div className={styles.wrap}>
          <Link href="/">RiBuzz</Link>
          <Link href="/experiencia-nfc">Experiencia NFC</Link>
          <Link href="/politica-de-privacidad">Privacidad</Link>
        </div>
      </footer>
    </div>
  );
}
