import vases from "@/assets/img/vases.jpg";
import stairs from "@/assets/img/stairs.jpg";
import portrait from "@/assets/img/portrait.jpg";
import skincare from "@/assets/img/skincare.jpg";
import leaves from "@/assets/img/leaves.jpg";
import dunes from "@/assets/img/dunes.jpg";
import moodboard from "@/assets/img/moodboard.jpg";
import studio from "@/assets/img/studio.jpg";
import perfume from "@/assets/img/perfume.jpg";
import arch from "@/assets/img/arch.jpg";
import handbag from "@/assets/img/handbag.jpg";
import cliffs from "@/assets/img/cliffs.jpg";
import figs from "@/assets/img/figs.jpg";
import pampas from "@/assets/img/pampas.jpg";
import maraPhoto from "@/assets/img/mara.jpg";
import danielPhoto from "@/assets/img/daniel.jpg";

export const media = {
  vases,
  stairs,
  portrait,
  skincare,
  leaves,
  dunes,
  moodboard,
  studio,
  perfume,
  arch,
  handbag,
  cliffs,
  figs,
  pampas,
};

export type Person = { name: string; initials: string; tone: string; photo?: string };

export type PersonKey = "mara" | "daniel" | "ines" | "theo" | "ruth";

export const people: Record<PersonKey, Person> = {
  mara: { name: "Mara Lindqvist", initials: "ML", tone: "#C9B79C", photo: maraPhoto },
  daniel: { name: "Daniel Osei", initials: "DO", tone: "#9DAA94", photo: danielPhoto },
  ines: { name: "Inès Moreau", initials: "IM", tone: "#B9A2C4" },
  theo: { name: "Theo Park", initials: "TP", tone: "#A9B6CF" },
  ruth: { name: "Ruth Adeyemi", initials: "RA", tone: "#D6A894" },
};

export const roles: Record<PersonKey, string> = {
  mara: "Creative Director",
  daniel: "Head of Brand, Halden",
  ines: "Senior Designer",
  theo: "Retoucher & Motion",
  ruth: "Producer",
};
