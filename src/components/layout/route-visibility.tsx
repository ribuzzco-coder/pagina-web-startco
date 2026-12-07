"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { hasStandaloneLandingLayout } from "@/lib/smart-objects-paths";

type RouteVisibilityProps = {
  children: ReactNode;
  hiddenPrefixes?: string[];
};

export function RouteVisibility({
  children,
  hiddenPrefixes = [
    "/hotelcaribeplaza",
    "/hotelvirreycartagena",
    "/hotelcaribecovenas",
    "/hotelmarierealcartagena",
    "/hotelcaribbeancartagena",
    "/proyecta",
    "/biondaymora",
    "/fiammata",
    "/nunaamautta",
    "/dianamarulanda",
    "/claudiaherrera",
    "/julianaarango",
    "/kristinamorales",
    "/motronik",
    "/neomech",
    "/xori",
    "/duvansequeira",
    "/kynd",
    "/furtivo",
    "/multimallas",
    "/bpc",
    "/portafolio",
    "/admin",
  ],
}: RouteVisibilityProps) {
  const pathname = usePathname();
  const shouldHide = hasStandaloneLandingLayout(pathname) || hiddenPrefixes.some((prefix) => pathname.startsWith(prefix));

  if (shouldHide) {
    return null;
  }

  return <>{children}</>;
}
