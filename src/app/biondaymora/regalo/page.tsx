import { createPageMetadata } from "@/lib/metadata";
import { BiondaYMoraExperience } from "../bionda-y-mora-experience";

export const metadata = createPageMetadata({
  title: "Raspa y gana de Bionda y Mora",
  description: "Participa en el raspa y gana de Bionda y Mora y descubre tu premio en la feria.",
  path: "/biondaymora/regalo",
});

export default function BiondaGiftPage() { return <BiondaYMoraExperience />; }
