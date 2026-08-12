import { Target, Eye, HeartHandshake, ShieldCheck, Users2, Lightbulb } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface OrgValue {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ORG_VALUES: OrgValue[] = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "Every registration is verified fairly and transparently, with a full audit trail.",
  },
  {
    icon: HeartHandshake,
    title: "Service",
    description: "Citizens and entrepreneurs are treated with respect at every office, every time.",
  },
  {
    icon: Users2,
    title: "Inclusion",
    description: "Support is designed to reach every resident of Adama, regardless of background.",
  },
  {
    icon: Lightbulb,
    title: "Growth",
    description: "We measure success by how many businesses genuinely grow, not just register.",
  },
];

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
}

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: "2015",
    title: "Bureau established",
    description:
      "WCHUO is founded under Adama City Administration to coordinate job creation and small enterprise development citywide.",
  },
  {
    year: "2019",
    title: "Sub-city office network expanded",
    description:
      "Registration and follow-up services extended to every sub-city and kebele office in Adama.",
  },
  {
    year: "2023",
    title: "Transformation tracking introduced",
    description:
      "A formal framework for recognizing MSE growth from Micro to Small to Medium enterprise status is adopted citywide.",
  },
  {
    year: "2026",
    title: "Digital services launched",
    description:
      "WCHUO introduces the Adama Smart Enterprise Management System (ASEMS) — online registration, tracking, and appointment booking for every citizen.",
  },
];

export const MISSION_STATEMENT =
  "To create sustainable jobs and support the growth of Micro and Small Enterprises across Adama City, through fair registration, consistent follow-up, and meaningful opportunities for every entrepreneur.";

export const VISION_STATEMENT =
  "An Adama City where every resident with a business idea has a clear, fair, and supported path to build it into a thriving enterprise.";

export const MISSION_VISION = [
  { icon: Target, label: "Our Mission", text: MISSION_STATEMENT },
  { icon: Eye, label: "Our Vision", text: VISION_STATEMENT },
];
