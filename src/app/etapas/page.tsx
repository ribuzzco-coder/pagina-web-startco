import { GrowthStageFinder } from "@/components/sections/growth-stage-finder";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { findGrowthStage, growthStages } from "@/lib/growth-stages";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Etapas de crecimiento para marcas de producto",
  description: "Ubica tu marca según sus ventas mensuales y conoce qué priorizar para avanzar con RiBuzz.",
  path: "/etapas",
});

export default async function GrowthStagesPage({ searchParams }: { searchParams: Promise<{ etapa?: string | string[] }> }) {
  const stage = findGrowthStage((await searchParams).etapa);
  return (
    <>
      <section className="bg-[#100a20] py-12 text-white sm:py-20" aria-labelledby="stages-title">
        <Container>
          <div className="mb-8 sm:mb-10">
            <h1 id="stages-title" className="max-w-3xl font-heading text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-6xl">
              Tu marca no necesita lo mismo en cada etapa.
            </h1>
            <p className="mt-5 max-w-2xl text-[#e3dbe9]">Usa tus ventas mensuales como punto de partida. En el diagnóstico también revisamos tus canales, tu equipo y la frecuencia de compra.</p>
          </div>
          <GrowthStageFinder key={stage?.id ?? "default"} initialStage={stage?.id} />
        </Container>
      </section>
      <section aria-labelledby="stages-comparison" className="bg-[#f4f0ed] py-12 text-[#261d2c] sm:py-16">
        <Container>
          <h2 id="stages-comparison" className="font-heading text-3xl font-semibold sm:text-5xl">Compara las etapas</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {growthStages.map(({ id, range, title, situation, focus }) => (
              <article key={id} id={id} className="scroll-mt-24 rounded-2xl border border-[#d6c8d7] bg-white p-6 target:border-[#653582] target:ring-2 target:ring-[#653582]">
                <p className="font-semibold text-[#653582]">{range} al mes</p>
                <h3 className="mt-2 font-heading text-2xl font-semibold sm:text-3xl">{title}</h3>
                <p className="mt-3">{situation}</p>
                <dl className="mt-3 border-t border-[#e3d9e5] pt-3">
                  <dt className="font-semibold">Primera prioridad</dt>
                  <dd className="mt-1">{focus}</dd>
                </dl>
              </article>
            ))}
          </div>
          <Button className="mt-6" href={SITE_CONFIG.diagnosisPath}>Agendar para revisar mi etapa</Button>
        </Container>
      </section>
    </>
  );
}
