export interface FaqItem {
  question: string;
  answer: string;
}

export const GENERAL_FAQS: FaqItem[] = [
  {
    question: "Who is eligible to register a business with WCHUO?",
    answer:
      "Any resident of Adama City with a valid National ID who owns or intends to start a Micro or Small Enterprise (MSE) can register. You must be the person the business is registered under — registration is tied to your National ID.",
  },
  {
    question: "What happens if I'm told I'm already registered?",
    answer:
      "WCHUO checks every new registration against existing records to prevent duplicates. If a match is found, you'll be asked to contact your local office so a Bureau Officer can review the existing record with you — this protects the integrity of city-wide business data and ensures support reaches genuinely new businesses.",
  },
  {
    question: "How long does registration approval take?",
    answer:
      "Most complete applications are reviewed within 3–5 working days. You can check the exact status of your application at any time using the Track Application page and your Application ID.",
  },
  {
    question: "Is there a fee to register?",
    answer:
      "Registration through WCHUO is free. Some downstream services (e.g. certain licenses issued by other city offices) may carry their own government fees, which will be communicated clearly if they apply to your business type.",
  },
  {
    question: "What documents do I need?",
    answer:
      "You'll need your National ID and basic business details (name, sector, location, capital, and employee information). See the Registration Requirements page for the full checklist before you begin.",
  },
  {
    question: "Can I edit my application after submitting it?",
    answer:
      "Once submitted, your core identity information is locked for verification purposes. If a Bureau Officer finds an issue, your application will be returned to you with a specific correction request rather than rejected outright.",
  },
];

export const TRAINING_FAQS: FaqItem[] = [
  {
    question: "Are training sessions free?",
    answer:
      "Yes. All WCHUO-run training programs are free for registered and prospective MSE owners in Adama City.",
  },
  {
    question: "Do I need to already be registered to attend training?",
    answer:
      "No — some introductory sessions (like business planning basics) are open to prospective entrepreneurs who haven't registered yet. Sector-specific and advanced sessions are generally reserved for registered MSE owners.",
  },
  {
    question: "How do I reserve a seat?",
    answer:
      "Use the Appointment Booking page and select 'Training' as the service, or contact your local office directly. Seats are limited and allocated on a first-come basis.",
  },
];
