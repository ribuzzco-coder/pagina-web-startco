"use client";

import { useId, useState } from "react";

import { Button } from "@/components/ui/button";
import { growthStages, stageDiagnosisLink, stageExamples, type GrowthStageId } from "@/lib/growth-stages";

export function GrowthStageFinder({ initialStage }: { initialStage?: GrowthStageId }) {
  const groupName = useId();
  const [stageId, setStageId] = useState<GrowthStageId | undefined>(initialStage);
  const stage = growthStages.find(({ id }) => id === stageId);

  return (
    <div className="grid items-stretch gap-4 sm:gap-5 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
      <div className="min-w-0 rounded-2xl border border-[#68547c] bg-[#20162d] p-4 sm:p-6">
        <fieldset aria-describedby={`${groupName}-hint`}>
          <legend className="font-heading text-xl font-semibold sm:text-2xl">¿Cuánto vende tu marca al mes?</legend>
          <p id={`${groupName}-hint`} className="mb-4 mt-1 text-sm text-[#ded1e8]">Elige un rango en pesos colombianos (COP).</p>
          <div className="grid gap-2 min-[360px]:grid-cols-2 lg:grid-cols-1">
            {growthStages.map(({ id, range }) => (
              <label
                key={id}
                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-[#76618b] px-3 py-2 text-sm font-semibold hover:bg-[#332344] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#e9d6ff] has-checked:border-[#d4b5ec] has-checked:bg-[#392649] sm:text-base"
              >
                <input
                  name={groupName}
                  className="size-4 shrink-0 accent-[#d4b5ec]"
                  type="radio"
                  value={id}
                  checked={stageId === id}
                  onChange={() => setStageId(id)}
                />
                {range}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#6e5686] bg-[#2e1d41] p-5 sm:p-7">
        <div aria-live="polite" aria-atomic="true">
          {stage ? (
            <>
              <p className="text-sm font-semibold text-[#edd7fc]">{stage.range} al mes</p>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-white sm:text-4xl">{stage.title}</h2>
              <p className="mt-3 text-[#f1e8f5]">{stage.situation}</p>
              <dl className="mt-5 grid gap-4 border-t border-[#78628b] pt-4 sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-white">Qué priorizar</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#eaddec]">{stage.focus}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-white">Cómo trabajamos contigo</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#eaddec]">{stage.work}</dd>
                </div>
              </dl>
            </>
          ) : (
            <>
              <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">Qué trabajar primero</h2>
              <p className="mt-3 max-w-md text-[#f1e8f5]">Elige el rango que más se acerca a tus ventas para ver una prioridad comercial y cómo podemos trabajar contigo.</p>
            </>
          )}
        </div>
        {stage && (
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href={`/proyectos?etapa=${stage.id}#trabajos`} data-funnel-event="case_open" variant="secondary">Ver ejemplo · {stageExamples[stage.id].project}</Button>
            <Button href={stageDiagnosisLink(stage)} data-funnel-event="diagnostic_cta">Agendar para revisar esta etapa</Button>
          </div>
        )}
      </div>
    </div>
  );
}
