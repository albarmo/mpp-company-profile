import {
  Briefcase,
  FileText,
  Landmark,
  Lightbulb,
  Map as MapIcon,
  Scale,
  Shield,
} from "lucide-react";

import type { PracticeArea, TeamMember } from "../types/law-firm-type";

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    description:
      "Governance, mergers, acquisitions, and operational structure.",
    gridClassName: "md:col-span-2 lg:col-span-2",
    icon: Briefcase,
    id: "SEC-01",
    title: "Corporate Matters",
  },
  {
    description: "Regulatory compliance and debt structuring for institutions.",
    gridClassName: "md:col-span-2 lg:col-span-2",
    icon: Landmark,
    id: "SEC-02",
    title: "Banking and Finance",
  },
  {
    description: "Civil, commercial, and arbitration representation.",
    gridClassName: "md:col-span-1",
    icon: Scale,
    id: "SEC-03",
    title: "Dispute Resolution",
  },
  {
    description: "Insolvency proceedings, restructuring, and asset recovery.",
    gridClassName: "md:col-span-1",
    icon: FileText,
    id: "SEC-04",
    title: "Restructuring",
  },
  {
    description: "Real estate transactions, zoning, and land acquisition.",
    gridClassName: "md:col-span-1",
    icon: MapIcon,
    id: "SEC-05",
    title: "Land and Property",
  },
  {
    description: "Trademark, copyright, patent, and portfolio enforcement.",
    gridClassName: "md:col-span-1",
    icon: Lightbulb,
    id: "SEC-06",
    title: "Intellectual Property",
  },
  {
    description: "Privacy compliance and DPO advisory for corporate clients.",
    gridClassName:
      "md:col-span-3 lg:col-span-4 lg:flex-row lg:items-center lg:justify-between",
    icon: Shield,
    id: "SEC-07",
    title: "Data Protection",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    bio: "Seasoned litigator with more than twenty years in complex corporate disputes and high-stakes arbitration.",
    education: [
      "Doctor of Law, Universitas Indonesia",
      "Master of Law, Leiden University",
    ],
    id: "ID-001",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=900&h=1200",
    memberships: [
      "PERADI",
      "Indonesian Receiver and Administrator Association",
    ],
    name: "Budi Mahardika",
    role: "Partner",
  },
  {
    bio: "Advises financial institutions and overseas investors on financing structures, licensing, and market entry.",
    education: ["Bachelor of Law, Universitas Padjadjaran"],
    id: "ID-002",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=900&h=1200",
    memberships: ["PERADI", "Asian Business Law Institute"],
    name: "Andi Pratama",
    role: "Partner",
  },
  {
    bio: "Leads intellectual property and data protection matters for technology, media, and health-sector clients.",
    education: [
      "LL.M. in Technology Law, Queen Mary University",
      "Bachelor of Law, Universitas Gadjah Mada",
    ],
    id: "ID-003",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=900&h=1200",
    memberships: ["Data Privacy Council", "PERADI"],
    name: "Siti Aminah",
    role: "Senior Associate",
  },
  {
    bio: "Focuses on land acquisition, real estate transactions, and developer-side commercial disputes.",
    education: ["Bachelor of Law, Universitas Airlangga"],
    id: "ID-004",
    image:
      "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&q=80&w=900&h=1200",
    memberships: ["PERADI"],
    name: "Raka Wibisana",
    role: "Associate",
  },
];

export const CLIENTS = [
  "TECHNOVA",
  "GLOBALBANK",
  "BUILDESTATE",
  "MEDIKACARE",
  "EDUCENTER",
  "FINTRUST",
];
