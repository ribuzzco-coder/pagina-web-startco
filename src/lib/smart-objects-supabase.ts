import "server-only";

import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { SmartObjectsLead } from "./smart-objects-lead";

export async function smartObjectsSupabaseAvailable() {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return false;
  try {
    const { error } = await createSupabaseAdminClient()
      .from("smart_objects_leads")
      .select("id")
      .limit(0)
      .abortSignal(AbortSignal.timeout(3_000));
    return !error;
  } catch {
    return false;
  }
}

export async function saveSmartObjectsLeadToSupabase(lead: SmartObjectsLead) {
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return "unavailable";

  const { id, source, archetype, establishment, ...details } = lead;
  const { error } = await createSupabaseAdminClient()
    .from("smart_objects_leads")
    .upsert({ id, source, archetype, establishment, details }, { onConflict: "id", ignoreDuplicates: true })
    .abortSignal(AbortSignal.timeout(10_000));

  if (!error) return "saved";
  if (error.code === "PGRST205" || error.code === "42P01") return "unavailable";
  return "unconfirmed";
}
