import { CITIZEN_PORTAL_IMAGES } from "@/features/citizen-portal/data/images";

export interface Testimonial {
  id: string;
  name: string;
  photo: string;
  sector: string;
  stageFrom: string;
  stageTo: string;
  quote: string;
}

/** Illustrative profiles for demonstration purposes — see data/images.ts. */
export const SUCCESS_STORIES: Testimonial[] = [
  {
    id: "selamawit",
    name: "Selamawit T.",
    photo: CITIZEN_PORTAL_IMAGES.story1,
    sector: "Textile & Garment",
    stageFrom: "Micro",
    stageTo: "Small",
    quote:
      "Registered through WCHUO in 2024. Now employs 6 people making traditional textiles for local markets.",
  },
  {
    id: "dawit",
    name: "Dawit K.",
    photo: CITIZEN_PORTAL_IMAGES.story2,
    sector: "Furniture Manufacturing",
    stageFrom: "Small",
    stageTo: "Medium",
    quote:
      "Grew his carpentry workshop with WCHUO follow-up support and a market-linkage referral.",
  },
  {
    id: "meron",
    name: "Meron A.",
    photo: CITIZEN_PORTAL_IMAGES.story3,
    sector: "Food Processing",
    stageFrom: "Micro",
    stageTo: "Small",
    quote:
      "Received entrepreneurship training and expanded her spice-processing business citywide.",
  },
];
