import { BookingCalendar } from "@/components/sections/booking-calendar";
import { DiagnosticRequestForm } from "@/components/sections/diagnostic-request-form";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { findGrowthStage } from "@/lib/growth-stages";
import { createPageMetadata } from "@/lib/metadata";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata = createPageMetadata({
  title: "Agenda una llamada con RiBuzz",
  description: "Elige un horario para conversar con RiBuzz sobre tu marca y qué priorizar en tus ventas.",
  path: "/diagnostico",
});

export default async function DiagnosticoPage({ searchParams }: { searchParams: Promise<{ etapa?: string | string[] }> }) {
  const stage = findGrowthStage((await searchParams).etapa);

  return (
    <div className="bg-[#100a20] text-white">
      <section aria-labelledby="booking-title" className="py-8 sm:py-14">
        <Container className="grid items-start gap-6 lg:grid-cols-[.75fr_1.25fr] lg:gap-12">
          <div>
            <h1 id="booking-title" className="max-w-lg font-heading text-4xl font-semibold leading-tight tracking-[-.05em] sm:text-6xl">
              Agenda una llamada con RiBuzz
            </h1>
            <p className="mt-4 max-w-md leading-relaxed text-[#e3dbe9]">Elige un horario. Hablaremos de cómo vende tu marca hoy y qué tiene sentido mejorar primero.</p>
            {stage && (
              <aside aria-label="Etapa que seleccionaste" className="mt-5 max-w-md rounded-xl border border-[#a38afa]/35 bg-[#201632] p-4 text-[#e9ddf4]">
                <p>Tu etapa <strong>{stage.title} · {stage.range} al mes</strong></p>
                <p className="mt-1 text-sm">{stage.focus}</p>
              </aside>
            )}
          </div>
          <div id="agenda" className="min-w-0 scroll-mt-24">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Button href={SITE_CONFIG.bookingUrl} data-funnel-event="booking_click">Abrir calendario</Button>
              <a href={SITE_CONFIG.whatsappUrl} data-funnel-event="whatsapp_click" className="inline-flex min-h-11 items-center font-semibold text-[#e2cafc] underline underline-offset-4">Consultar por WhatsApp</a>
            </div>
            <BookingCalendar bookingUrl={SITE_CONFIG.bookingUrl} />
          </div>
        </Container>
      </section>

      <section id="diagnostico-form" className="scroll-mt-24 border-t border-white/15 py-8 sm:py-12">
        <Container className="max-w-4xl">
          <details>
            <summary className="cursor-pointer font-heading text-xl font-semibold">Prefiero enviar mi contexto por escrito</summary>
            <p className="mb-5 text-[#e3dbe9]">Puedes contarnos qué vendes y qué quieres mejorar. Consulta la <a href="/politica-de-privacidad" className="underline underline-offset-4">política de tratamiento de datos</a>.</p>
            <DiagnosticRequestForm
              key={stage?.id ?? "default"}
              bookingUrl={SITE_CONFIG.bookingUrl}
              initialContext={stage ? `Etapa seleccionada: ${stage.title} (${stage.range} COP al mes). Prioridad que quiero revisar: ${stage.focus}` : undefined}
            />
          </details>
        </Container>
      </section>
    </div>
  );
}
