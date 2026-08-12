export interface TrainingProgram {
  id: string;
  title: string;
  description: string;
  schedule: string;
  duration: string;
  seatsTotal: number;
  seatsFilled: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  audience: "Prospective owners" | "Registered MSEs" | "All";
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: "biz-planning",
    title: "Business Planning Fundamentals",
    description:
      "Learn to structure a business plan, estimate startup costs, and set realistic first-year goals.",
    schedule: "Every Monday & Wednesday, 9:00 AM",
    duration: "2 weeks",
    seatsTotal: 30,
    seatsFilled: 22,
    level: "Beginner",
    audience: "Prospective owners",
  },
  {
    id: "bookkeeping",
    title: "Financial Literacy & Bookkeeping",
    description:
      "Practical cash-flow tracking, simple bookkeeping, and preparing for tax obligations as an MSE.",
    schedule: "Every Tuesday, 2:00 PM",
    duration: "3 weeks",
    seatsTotal: 25,
    seatsFilled: 25,
    level: "Beginner",
    audience: "Registered MSEs",
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing for MSEs",
    description:
      "Using social media, mobile money, and basic digital tools to reach more customers.",
    schedule: "Saturdays, 10:00 AM",
    duration: "1 day (intensive)",
    seatsTotal: 40,
    seatsFilled: 18,
    level: "Intermediate",
    audience: "Registered MSEs",
  },
  {
    id: "export-readiness",
    title: "Export Readiness Workshop",
    description:
      "Preparing manufacturing and trade businesses for regional and export market opportunities.",
    schedule: "Monthly — third Thursday, 9:00 AM",
    duration: "1 day",
    seatsTotal: 20,
    seatsFilled: 9,
    level: "Advanced",
    audience: "Registered MSEs",
  },
  {
    id: "leadership",
    title: "Growing Your Team — People & Leadership",
    description:
      "For business owners hiring their first employees: basic labor practices, scheduling, and team leadership.",
    schedule: "Every other Friday, 2:00 PM",
    duration: "4 sessions",
    seatsTotal: 25,
    seatsFilled: 11,
    level: "Intermediate",
    audience: "Registered MSEs",
  },
  {
    id: "orientation",
    title: "New Entrepreneur Orientation",
    description:
      "An introduction to WCHUO services, registration process, and available support for first-time entrepreneurs.",
    schedule: "First Monday of every month, 9:00 AM",
    duration: "Half-day",
    seatsTotal: 50,
    seatsFilled: 31,
    level: "Beginner",
    audience: "All",
  },
];
