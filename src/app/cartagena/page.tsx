import { connection } from "next/server";
import { SmartObjectsLanding } from "@/components/smart-objects/landing";
import { campaignMetadata } from "@/components/smart-objects/content";
import { isSmartObjectsCaptureConfigured } from "@/lib/smart-objects-capture";

import { smartObjectsSupabaseAvailable } from "@/lib/smart-objects-supabase";

export const metadata = campaignMetadata("cartagena");

export default async function Page() {
  await connection();
  const automaticAvailable = isSmartObjectsCaptureConfigured() || await smartObjectsSupabaseAvailable();
  return <SmartObjectsLanding campaign="cartagena" automaticAvailable={automaticAvailable} />;
}
