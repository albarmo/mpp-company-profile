import type { LucideIcon } from "lucide-react";

export type PracticeArea = {
  description: string;
  gridClassName: string;
  icon: LucideIcon;
  id: string;
  title: string;
};

export type TeamMember = {
  bio: string;
  education: string[];
  id: string;
  image: string;
  memberships: string[];
  name: string;
  role: string;
};

export type ContactFormValues = {
  email: string;
  identity: "CORPORATE" | "INDIVIDUAL";
  message: string;
  name: string;
  phone: string;
  service: string;
};
