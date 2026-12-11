import { z } from "zod";

import { apiError, apiOk, handleRouteError } from "@/lib/api/response";
import { readJsonBody } from "@/lib/api/validation";
import { env } from "@/lib/env";
import { applyRateLimit } from "@/lib/security/rate-limit";
import { getClientIp } from "@/lib/security/request";

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  phone: z.string().trim().min(7).max(30),
  brand: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  preference: z.string().trim().max(100),
  consent: z.literal(true),
});

export async function POST(request: Request) {
  try {
    await applyRateLimit({
      scope: "eva-leads",
      identifier: getClientIp(request),
      limit: env.RATE_LIMIT_MAX_PUBLIC_REQUESTS,
      windowMs: env.RATE_LIMIT_WINDOW_MS,
    });

    const parsed = schema.safeParse(await readJsonBody<unknown>(request));
    if (!parsed.success) return apiError(400, "INVALID_PAYLOAD", "Revisa tus datos y acepta el tratamiento para continuar.");

    const webhook = env.FERIA_EVA_SHEETS_WEBHOOK_URL;
    if (!webhook) return apiError(503, "LEAD_STORAGE_NOT_CONFIGURED", "El registro está temporalmente en configuración.");

    const submittedAt = new Date().toISOString();
    const sampleByPreference: Record<string, string> = {
      "Suave · arándanos": "Muestra propuesta · Místico Nocturno",
      "Medio · cebolla asada": "Muestra propuesta · Rayo Asador",
      "Alto · habanero": "Muestra propuesta · Dragón Inmortal",
    };
    const isLamacha = parsed.data.brand.toLowerCase() === "lamachamex";
    const brandSlug = parsed.data.brand
      .normalize("NFD")
      .replace(/[\\u0300-\\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        ...parsed.data,
        brand: brandSlug,
        brandLabel: parsed.data.brand,
        productInterest: parsed.data.preference,
        preference: parsed.data.preference,
        samplePrize: isLamacha ? sampleByPreference[parsed.data.preference] ?? "Muestra propuesta" : "",
        consentVersion: isLamacha ? "lamachamex-muestra-propuesta-v1" : "feria-eva-lead-v1",
        sourcePath: `/eva/${brandSlug}`,
        source: "feria-eva-brand-experience",
        submittedAt,
        consentAt: submittedAt,
      }),
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    if (!response.ok) return apiError(502, "LEAD_STORAGE_FAILED", "No pudimos confirmar el registro. Inténtalo de nuevo.");
    return apiOk({ saved: true }, { status: 202 });
  } catch (error) {
    if (error instanceof SyntaxError) return apiError(400, "INVALID_JSON", "La solicitud no es válida.");
    return handleRouteError(error, "api.eva_leads");
  }
}
