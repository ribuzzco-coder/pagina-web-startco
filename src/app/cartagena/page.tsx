import { connection } from "next/server";
import { SmartObjectsLanding } from "@/components/smart-objects/landing";
import { campaignMetadata } from "@/components/smart-objects/content";
import { isSmartObjectsCaptureConfigured } from "@/lib/smart-objects-capture";

export const metadata = campaignMetadata("cartagena");

export default async function Page() {
  await connection();
  return <SmartObjectsLanding campaign="cartagena" automaticAvailable={isSmartObjectsCaptureConfigured()} />;
}
