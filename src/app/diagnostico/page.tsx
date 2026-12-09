import { CTASection } from "@/components/sections/cta-section";
import { DiagnosticRequestForm } from "@/components/sections/diagnostic-request-form";
import { FAQAccordion } from "@/components/sections/faq-accordion";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionDivider } from "@/components/ui/section-divider";
import { SectionTitle } from "@/components/ui/section-title";
import { diagnosisExpectations, diagnosisNextSteps, homeFaqs } from "@/lib/content";
import { findGrowthStage } from "@/lib/growth-stages";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";

const diagnosisHighlights = [
  "Qué vendes y quién suele comprarte",
  "Un ejemplo de una venta que quedó a medias",
  "Qué quieres mejorar primero y cuándo",
] as const;

export const metadata = createPageMetadata({
  title: "Diagnóstico",
  description:
    "Describe cómo vende tu marca, en qué punto necesitas ayuda y cuándo te gustaría empezar. Al enviar la solicitud verás el siguiente paso disponible.",
  path: "/diagnostico",
});

export default async function DiagnosticoPage({ searchParams }: { searchParams: Promise<{ etapa?: string | string[] }> }) {
  const stage = findGrowthStage((await searchParams).etapa);
  return (
    <>
      <section className="relative -mt-[76px] overflow-hidden bg-[#08051b] pb-14 pt-[76px] sm:pb-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(108,67,239,.3),transparent_48%),linear-gradient(140deg,#08051b,#120a2d)]" />
        <Container className="relative grid gap-10 py-16 lg:grid-cols-[1fr_.7fr] lg:items-end lg:py-20">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[.18em] text-[#bcaaff]">Diagnóstico RiBuzz</p>
            <h1 className="mt-5 max-w-3xl font-heading text-5xl font-semibold leading-[.98] tracking-[-.055em] text-white sm:text-6xl">
              ¿En qué parte de la venta necesitas ayuda?
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#c9c1d9]">
              Cuéntanos qué está pasando con tus ventas y qué quieres mejorar. Tus respuestas nos ayudan a orientar el siguiente paso.
            </p>
            <a href="#diagnostico-form" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#6d42e8] px-6 font-semibold text-white transition hover:bg-[#7b55ef] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bbaaff]">
              Empezar el diagnóstico
            </a>
          </div>
          <div className="rounded-[26px] border border-[#a38afa]/25 bg-[#15102f]/85 p-7">
            <p className="font-heading text-xs font-semibold uppercase tracking-[.16em] text-[#bba8ff]">Qué tener a mano</p>
            <ul className="mt-4 divide-y divide-white/10">
              {diagnosisHighlights.map((item) => (
                <li key={item} className="py-3 font-heading font-semibold text-white">{item}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm leading-relaxed text-[#bdb3d2]">
              Puedes usar algo que ya hayas visto, como una duda que se repite en WhatsApp o carritos que quedan sin pagar.
            </p>
          </div>
        </Container>
      </section>

      <section className="scroll-mt-24 pb-16 sm:pb-20" id="diagnostico-form">
        <Container className="max-w-4xl">
          <div className="mb-6 border-l-2 border-[#bfa2ff] pl-5">
            <h2 className="font-heading text-xl font-semibold text-white">Tu contacto, tu negocio y el reto comercial</h2>
            <p className="mt-2 max-w-2xl leading-relaxed text-[#d1c5df]">
              Te preguntaremos por el plazo, si ya tienes una idea de la inversión y quién participa en la decisión.
              Al enviar el formulario verás el siguiente paso disponible. Consulta la{" "}
              <a className="underline underline-offset-4" href="/politica-de-privacidad">política de tratamiento de datos</a>
              {" "}o <a className="underline underline-offset-4" href={SITE_CONFIG.whatsappUrl}>escribir al equipo por WhatsApp</a>.
            </p>
          </div>
          {stage && (
            <aside aria-label="Etapa que seleccionaste" className="mb-6 rounded-xl border border-[#a38afa]/35 bg-[#201632] p-5 text-[#e9ddf4]">
              <p>Tu etapa seleccionada <strong>{stage.title} · {stage.range} al mes</strong></p>
              <p className="mt-2">{stage.focus} Agregamos esta referencia al contexto del formulario, donde puedes editarla.</p>
            </aside>
          )}
          <DiagnosticRequestForm
            key={stage?.id ?? "default"}
            bookingUrl={SITE_CONFIG.bookingUrl}
            initialContext={stage ? `Etapa seleccionada: ${stage.title} (${stage.range} COP al mes). Prioridad que quiero revisar: ${stage.focus}` : undefined}
          />
        </Container>
      </section>

      <SectionDivider />

      <section className="cv-auto py-16 sm:py-20">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="Qué pasa después"
            title="¿Qué verás al terminar?"
            description="Según tus respuestas, podrás abrir la agenda, elegir un recurso para tu reto o suscribirte a los contenidos de RiBuzz."
          />

          <div className="mx-auto mt-10 grid max-w-5xl gap-5 md:grid-cols-3">
            {diagnosisNextSteps.map((item) => (
              <Card key={item.title} className="rounded-[24px] p-7 text-left">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8b6ff0]">
                  {item.eyebrow}
                </p>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-[#E4DFF7] [text-wrap:balance]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#98A0B3] [text-wrap:pretty] sm:text-base">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      <section className="cv-auto py-16 sm:py-20">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="Qué revisamos"
            title="¿Qué revisamos si trabajamos juntos?"
            description="Seguimos el recorrido de un cliente, desde que descubre tu marca hasta que compra o deja de responder."
          />

          <div className="mx-auto mt-10 max-w-4xl rounded-[28px] border-y border-white/10">
            {diagnosisExpectations.map((item) => (
              <div
                key={item.title}
                className="grid gap-3 border-b border-white/8 px-2 py-6 text-center last:border-b-0 sm:grid-cols-[0.8fr_1.2fr] sm:items-center sm:text-left"
              >
                <h3 className="text-base font-semibold text-[#E4DFF7] [text-wrap:balance]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#98A0B3] [text-wrap:pretty] sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <SectionDivider />

      <section className="cv-auto py-16 sm:py-20">
        <Container>
          <SectionTitle
            align="center"
            eyebrow="FAQ"
            title="Antes de enviar tu solicitud"
            description="Qué puedes esperar de la primera conversación y de una propuesta de trabajo."
          />

          <div className="mx-auto mt-8 max-w-4xl">
            <FAQAccordion items={homeFaqs} />
          </div>
        </Container>
      </section>

      <CTASection
        centered
        eyebrow="Siguiente paso"
        title="Cuéntanos qué pasa cuando alguien quiere comprarte."
        description="Si todavía tienes una pregunta sobre cómo trabajamos, también puedes escribirnos directamente."
        primaryLabel="Empezar el diagnóstico"
        primaryHref="#diagnostico-form"
        primaryVariant="shimmer"
        secondaryLabel="Escribir por WhatsApp"
        secondaryHref={SITE_CONFIG.whatsappUrl}
        secondaryExternal
        actionsClassName="justify-center"
      />
    </>
  );
}
