import { connection } from "next/server";
import { SmartObjectsLanding } from "@/components/smart-objects/landing";
import { campaignMetadata, getSharedSector } from "@/components/smart-objects/content";
import { isSmartObjectsCaptureConfigured } from "@/lib/smart-objects-capture";

import { smartObjectsSupabaseAvailable } from "@/lib/smart-objects-supabase";

type PageProps = { searchParams: Promise<{ sector?: string | string[] }> };

export async function generateMetadata({ searchParams }: PageProps) {
  return campaignMetadata("smart-objects", getSharedSector((await searchParams).sector));
}

export default async function Page({ searchParams }: PageProps) {
  await connection();
  const automaticAvailable = isSmartObjectsCaptureConfigured() || await smartObjectsSupabaseAvailable();
  return <SmartObjectsLanding campaign="smart-objects" automaticAvailable={automaticAvailable} initialArchetype={getSharedSector((await searchParams).sector)} />;
}
