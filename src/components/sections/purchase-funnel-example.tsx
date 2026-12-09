"use client";

import { useState } from "react";

const steps = [
  { label: "Visitas", count: 1000, question: "¿Está llegando la gente adecuada?", detail: "Compara el origen de las visitas con la intención de compra. Revisa si la página cumple lo que promete el anuncio." },
  { label: "Añaden al carrito", count: 150, question: "¿El producto convence?", detail: "Revisa fotos, precio, variantes y condiciones de envío antes del botón de compra." },
  { label: "Inician el pago", count: 90, question: "¿El carrito facilita seguir?", detail: "Prueba el carrito en celular y revisa cuándo se muestran los costos y plazos de entrega." },
  { label: "Compran", count: 45, question: "¿Qué impide terminar?", detail: "Revisa medios de pago, errores y pasos que el cliente podría completar con menos esfuerzo." },
] as const;

const formatCount = new Intl.NumberFormat("es-CO");
const formatPercent = new Intl.NumberFormat("es-CO", { style: "percent", maximumFractionDigits: 1 });

export function PurchaseFunnelExample() {
  const [selected, setSelected] = useState(1);
  const step = steps[selected];
  const previous = steps[selected - 1];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <fieldset className="min-w-0 space-y-2">
        <legend className="mb-2 font-semibold">Elige un paso del embudo</legend>
        {steps.map(({ label, count }, index) => (
          <label key={label} className="relative flex min-h-12 cursor-pointer items-center gap-2 overflow-hidden rounded-lg border border-[#b59bc4] bg-white px-3 has-checked:ring-2 has-checked:ring-[#653582]">
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 bg-[#e7d7f4]" style={{ width: `${count / steps[0].count * 100}%` }} />
            <input type="radio" name="purchase-funnel-step" className="relative accent-[#653582]" checked={selected === index} onChange={() => setSelected(index)} />
            <span className="relative flex-1 text-sm font-semibold">{label}</span>
            <span className="relative font-mono text-sm">{formatCount.format(count)}</span>
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" aria-atomic="true" className="rounded-xl border border-[#b59bc4] bg-white p-5">
        <h3 className="font-heading text-xl font-semibold">{step.question}</h3>
        {previous && <p className="mt-2 font-semibold text-[#653582]">{formatPercent.format(step.count / previous.count)} pasa desde «{previous.label.toLowerCase()}».</p>}
        <p className="mt-3">{step.detail}</p>
      </div>
    </div>
  );
}
