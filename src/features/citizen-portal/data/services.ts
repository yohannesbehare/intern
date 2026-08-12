import {
  FileText,
  TrendingUp,
  Users,
  CheckCircle2,
  CalendarDays,
  Search,
  type LucideIcon,
} from "lucide-react";
import { ROUTES } from "@/lib/constants";

export interface CitizenService {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  longDescription: string;
  href: string;
  category: "Registration" | "Monitoring" | "Growth" | "Support";
}

export const CITIZEN_SERVICES: CitizenService[] = [
  {
    id: "registration",
    icon: FileText,
    title: "MSE Registration",
    description: "Register a new startup or micro/small enterprise online.",
    longDescription:
      "Register your startup or micro/small enterprise through a guided online application. Your National ID is checked against existing records in real time, so you'll know immediately if you're already registered — no waiting, no duplicate paperwork.",
    href: ROUTES.registerWizard,
    category: "Registration",
  },
  {
    id: "followup",
    icon: TrendingUp,
    title: "Business Follow-up",
    description: "Regular check-ins to support your business growth.",
    longDescription:
      "Once registered, your business is enrolled in a periodic follow-up cycle. A WCHUO officer visits or calls to check on your progress, understand your challenges, and connect you with the right support.",
    href: ROUTES.services,
    category: "Monitoring",
  },
  {
    id: "training",
    icon: Users,
    title: "Training Programs",
    description: "Skill-building and entrepreneurship training sessions.",
    longDescription:
      "Hands-on workshops covering business planning, financial literacy, digital tools, and sector-specific skills — delivered regularly at Bureau offices across Adama.",
    href: ROUTES.trainingPrograms,
    category: "Growth",
  },
  {
    id: "transformation",
    icon: CheckCircle2,
    title: "Business Transformation",
    description: "Track your growth from Micro to Small to Medium enterprise.",
    longDescription:
      "As your business grows, WCHUO tracks and formally recognizes your transformation from Micro to Small to Medium enterprise status — unlocking access to additional support and opportunities at each stage.",
    href: ROUTES.services,
    category: "Growth",
  },
  {
    id: "appointments",
    icon: CalendarDays,
    title: "Appointment Booking",
    description: "Schedule a visit to your local WCHUO office.",
    longDescription:
      "Skip the queue — book a specific date and time for registration, document correction, consultation, or training enrollment at your convenience.",
    href: ROUTES.bookAppointment,
    category: "Support",
  },
  {
    id: "tracking",
    icon: Search,
    title: "Application Tracking",
    description: "Check the real-time status of your submitted application.",
    longDescription:
      "Enter your Application ID at any time to see exactly where your registration stands — submitted, under verification, awaiting approval, or completed.",
    href: ROUTES.trackApplication,
    category: "Support",
  },
];
