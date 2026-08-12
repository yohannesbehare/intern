import { ROUTES } from "@/lib/constants";

export interface PublicNavItem {
  title: string;
  url: string;
}

/** Primary navigation links shown in the citizen portal header and footer. */
export const PUBLIC_NAV_ITEMS: PublicNavItem[] = [
  { title: "Home", url: ROUTES.home },
  { title: "About WCHUO", url: ROUTES.about },
  { title: "Services", url: ROUTES.services },
  { title: "Requirements", url: ROUTES.registrationRequirements },
  { title: "Training", url: ROUTES.trainingPrograms },
  { title: "Announcements", url: ROUTES.announcementsPublic },
  { title: "Contact", url: ROUTES.contact },
];

/** Secondary/utility links — surfaced as header buttons rather than the main nav. */
export const PUBLIC_UTILITY_LINKS: PublicNavItem[] = [
  { title: "Track Application", url: ROUTES.trackApplication },
  { title: "Book Appointment", url: ROUTES.bookAppointment },
];
