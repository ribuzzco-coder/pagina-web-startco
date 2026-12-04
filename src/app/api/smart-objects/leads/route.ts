import { apiError, apiOk } from "@/lib/api/response";
import { getSmartObjectsCaptureConfig } from "@/lib/smart-objects-capture";
import { parseSmartObjectsLead } from "@/lib/smart-objects-lead";
import { saveSmartObjectsLeadToSheets } from "@/lib/smart-objects-sheets";

import { saveSmartObjectsLeadToSupabase } from "@/lib/smart-objects-supabase";

export const runtime = "nodejs";

const maximumBodyBytes = 16_384;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site" ||
      (origin && fetchSite !== "same-origin" && origin !== new URL(request.url).origin)) {
    return apiError(403, "CROSS_ORIGIN", "Este formulario solo puede enviarse desde la página de RiBuzz.");
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return apiError(415, "UNSUPPORTED_MEDIA_TYPE", "El formato de la solicitud no es válido.");
  }
  if (Number(request.headers.get("content-length")) > maximumBodyBytes) {
    return apiError(413, "PAYLOAD_TOO_LARGE", "La solicitud es demasiado larga.");
  }

  let input: unknown;
  try {
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody) > maximumBodyBytes) {
      return apiError(413, "PAYLOAD_TOO_LARGE", "La solicitud es demasiado larga.");
    }
    input = JSON.parse(rawBody);
  } catch {
    return apiError(400, "INVALID_PAYLOAD", "No pudimos leer la solicitud.");
  }

  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return apiError(400, "INVALID_PAYLOAD", "Revisa los datos del formulario.");
  }
  const fields = input as Record<string, unknown>;
  if (fields.companyFax !== "") {
    return apiError(400, "INVALID_PAYLOAD", "No pudimos validar el envío.");
  }

  const lead = parseSmartObjectsLead(fields);
  if (!lead) {
    return apiError(400, "INVALID_PAYLOAD", "Revisa los campos obligatorios y el formato de contacto.");
  }

  try {
    const result = await saveSmartObjectsLeadToSupabase(lead);
    if (result === "saved") return apiOk({ id: lead.id }, { status: 201 });
    if (result === "unconfirmed") return storageUnconfirmed();
  } catch {
    return storageUnconfirmed();
  }

  const config = getSmartObjectsCaptureConfig();
  if (!config) {
    return apiError(503, "GOOGLE_SHEETS_NOT_CONFIGURED", "El envío automático no está disponible. Puedes continuar por WhatsApp.");
  }

  try {
    const storedLead = { ...lead, createdAt: new Date().toISOString(), status: "Nuevo" as const };
    if (config.kind === "sheets") {
      if (await saveSmartObjectsLeadToSheets(config, storedLead)) {
        return apiOk({ id: lead.id }, { status: 201 });
      }
      return storageUnconfirmed();
    }

    const response = await fetch(config.url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: config.secret,
        lead: storedLead,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
    const receipt = response.ok ? await response.json() : null;
    if (receipt?.ok === true && receipt.id === lead.id) {
      return apiOk({ id: lead.id }, { status: 201 });
    }
  } catch {
    // A retry keeps the same ID in case storage committed before the timeout.
  }

  return storageUnconfirmed();
}

function storageUnconfirmed() {
  return apiError(502, "GOOGLE_SHEETS_NOT_CONFIRMED", "No pudimos confirmar el guardado. Puedes reintentar o continuar por WhatsApp.");
}
