export interface InternshipPartner {
  id: string;
  name: string;
  subtitle: string;
  sector: string;
  logo: string;
  secondaryLogo?: string;
  darkBg?: boolean;
}

export const INTERNSHIP_KALAM_NOTE =
  "MindLyft AI collaborates with Kalam Centre, which holds the MoU with these partners in Russia.";

export const INTERNSHIP_STRUCTURE_ROWS = [
  { label: "Live Online Training", hours: "24 hrs" },
  { label: "Practical Internship", hours: "24 hrs" },
  { label: "Assessment & Performance Review", hours: "12 hrs" },
  { label: "Total", hours: "60 hrs", isTotal: true },
];

export const INTERNSHIP_HOME_STRUCTURE_ROWS = [
  { label: "Live Online Training", hours: "24 hrs" },
  { label: "Practical Internship", hours: "24 hrs" },
  { label: "Assessment", hours: "12 hrs" },
  { label: "Total", hours: "60 hrs", isTotal: true },
];

export const INTERNSHIP_CHIPS = [
  "Practical application",
  "International exposure",
  "Hands-on problem-solving",
  "Industry assignments",
  "Career readiness",
];

export const INTERNSHIP_PARTNERS: InternshipPartner[] = [
  {
    id: "viniti-tc164",
    name: "VINITI RAS & Technical Committee 164",
    subtitle: "Russian Academy of Sciences",
    sector: "Academia · AI Standardisation",
    logo: "/images/internship/viniti-ras.webp",
    secondaryLogo: "/images/internship/tc-164.webp",
  },
  {
    id: "iva-technologies",
    name: "IVA Technologies",
    subtitle: "Enterprise Unified Communications",
    sector: "ICT",
    logo: "/images/internship/iva-tech.jpg",
  },
  {
    id: "cdo-global",
    name: "CDO Global",
    subtitle: "AI-powered Test Preparation",
    sector: "EdTech",
    logo: "/images/internship/cdo-global.png",
  },
  {
    id: "oyla-magazine",
    name: "OYLA Magazine and Education Private Limited",
    subtitle: "Educational Print Media",
    sector: "Publishing",
    logo: "/images/internship/oyla-white.png",
    darkBg: true,
  },
];
