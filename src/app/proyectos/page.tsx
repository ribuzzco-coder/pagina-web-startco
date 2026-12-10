import Link from "next/link";
import { HeroTopics } from "@/components/sections/hero-topics";
import { PurchaseFunnelExample } from "@/components/sections/purchase-funnel-example";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { createPageMetadata } from "@/lib/metadata";
import { findGrowthStage, stageDiagnosisLink, stageExamples } from "@/lib/growth-stages";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Casos y proyectos de RiBuzz",
  description: "Explora proyectos de marcas de producto y prueba experiencias de adquisición, compra y recompra.",
  path: "/proyectos",
});

const interactive = [
  {
    name: "Activaciones para ferias",
    copy: "Juega como visitante y revisa cómo la marca podría continuar la conversación por email o WhatsApp.",
    href: "/activaciones-ferias",
    action: "Probar una activación",
  },
  {
    name: "Experiencia NFC",
    copy: "Simula la apertura de un catálogo, una carta o una guía desde una pieza física.",
    href: "/experiencia-nfc",
    action: "Simular un toque NFC",
  },
];

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ etapa?: string | string[] }> }) {
  const stage = findGrowthStage((await searchParams).etapa);
  const example = stage && stageExamples[stage.id];
  return (
    <>
      <section className="bg-[#100a20] py-12 text-white sm:py-20">
        <Container className="grid items-center gap-7 lg:grid-cols-[1fr_.85fr] lg:gap-12">
          <div>
            <h1 className="max-w-4xl font-heading text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-6xl">
              El trabajo detrás de una mejor experiencia de compra
            </h1>
            <p className="mt-5 max-w-xl text-[#e3dbe9]">Explora el reto de cada marca y las decisiones que tomamos para que sus clientes pudieran entender, elegir o comprar con más facilidad.</p>
          </div>
          <HeroTopics label="Explora proyectos RiBuzz" topics={[
            { label: "Casos", icon: "open", title: "Conoce el reto detrás de cada proyecto", detail: "Mira qué necesitaba la marca y qué solución se construyó.", href: "#trabajos", action: "Explorar casos" },
            { label: "Demos", icon: "gift", title: "Vive la experiencia del cliente", detail: "Prueba un juego de feria o una interacción NFC.", href: "#demos", action: "Probar experiencias" },
            { label: "Embudo", icon: "store", title: "Encuentra el paso que frena la compra", detail: "Explora cómo leemos visitas, carrito y compra con un ejemplo.", href: "#ejemplo-embudo", action: "Probar el embudo" },
          ]} />
        </Container>
      </section>
      <FeaturedProjects suggestedProject={example?.project} reason={example?.reason} />
      <section id="demos" aria-labelledby="demos-title" className="scroll-mt-24 bg-[#f4f0ed] py-12 text-[#261d2c] sm:py-16">
        <Container>
          <h2 id="demos-title" className="font-heading text-3xl font-semibold sm:text-5xl">Pruébalas como cliente</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {interactive.map(({ name, copy, href, action }) => (
              <li key={href} className="rounded-2xl border border-[#d6c8d7] bg-white p-6">
                <h3 className="font-heading text-2xl font-semibold">{name}</h3>
                <p className="my-3">{copy}</p>
                <Link href={href} data-funnel-event="case_open" className="inline-flex min-h-11 items-center font-semibold text-[#653582] underline underline-offset-4">{action}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <section id="ejemplo-embudo" aria-labelledby="example-funnel-title" className="scroll-mt-24 bg-[#e6daf2] py-12 text-[#261d2c] sm:py-16">
        <Container>
          <h2 id="example-funnel-title" className="font-heading text-3xl font-semibold sm:text-5xl">¿En qué paso se pierde la compra?</h2>
          <p className="mb-6 mt-3 max-w-2xl">Prueba cómo leemos un embudo de tienda. Las cifras son ficticias y sirven para explicar la medición.</p>
          <PurchaseFunnelExample />
        </Container>
      </section>
      <section className="bg-[#171122] py-12 text-white">
        <Container className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-heading text-3xl font-semibold">¿Qué quieres mejorar en tu marca?</h2>
          <Button href={stage ? stageDiagnosisLink(stage) : SITE_CONFIG.diagnosisPath}>{stage ? "Agendar para revisar esta etapa" : "Agendar llamada"}</Button>
        </Container>
      </section>
    </>
  );
}
