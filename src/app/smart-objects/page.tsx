import { connection } from "next/server";
import { SmartObjectsLanding } from "@/components/smart-objects/landing";
import { campaignMetadata } from "@/components/smart-objects/content";
import { isSmartObjectsCaptureConfigured } from "@/lib/smart-objects-capture";

export const metadata = campaignMetadata("smart-objects");

export default async function Page() {
  await connection();
  return <SmartObjectsLanding campaign="smart-objects" automaticAvailable={isSmartObjectsCaptureConfigured()} />;
}
