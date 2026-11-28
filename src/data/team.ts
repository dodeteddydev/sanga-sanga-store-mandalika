import type { ImageMetadata } from "astro";
import founder from "../assets/images/team/founder.webp";
import ceo from "../assets/images/team/ceo.webp";
import reseller from "../assets/images/team/reseller.webp";

export interface TeamMember {
  name: string;
  role: string;
  image: ImageMetadata;
}

export const team: TeamMember[] = [
  {
    name: "Bambang Pranoto",
    role: "Visioner & Founder Sanga Sanga Group",
    image: founder,
  },
  {
    name: "Riva Effrianti",
    role: "Founder & CEO Sanga Sanga Group",
    image: ceo,
  },
  {
    name: "Dodek Marley",
    role: "Reseller Sanga Sanga Store Mandalika",
    image: reseller,
  },
];
