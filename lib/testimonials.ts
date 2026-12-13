// Testimonials, honest placeholders, NOT real reviews.
//
// READ THIS BEFORE ADDING ANYTHING:
// JP Smart Solutions Ltd's Facebook Page has NO reviews ("Not yet rated (0 reviews)") and no usable
// testimonial quotes. The only external comment on the whole Page is one person
// saying "Well said", that is not a testimonial and is NOT used here.
//
// So this file holds NO quotes. The carousel shows clearly-marked invitation cards
// (placeholders) until JP Smart Solutions Ltd supplies real reviews. A placeholder card has NO name,
// NO photo, NO company and NO star rating, and its text is an invitation addressed
// to the visitor, never a sentence written as if a client said it.
//
// ADDING A REAL REVIEW IS A ONE-LINE CHANGE: add an object to `reviews` below
// (quote, name, role, source, date, and the source post URL when there is one).
// As soon as `reviews` has at least one entry, the carousel shows the real
// reviews instead of the placeholders. Only add a review that a real person
// actually gave, with their permission, quoted word for word.

export interface TestimonialReview {
  quote: string;
  name: string;
  role: string; // e.g. "Training participant" or "Client", only what is known
  source: string; // where the review came from, e.g. "Facebook"
  date: string;
  postUrl?: string;
}

// No real reviews yet. Do not add one unless a real person gave it.
export const reviews: TestimonialReview[] = [];

export interface TestimonialPlaceholder {
  id: string;
  audience: string; // who the open space is for, a label, not a person
  invitation: string; // invitation addressed to the visitor, NOT a client quote
  hint: string; // what to share
}

export const placeholders: TestimonialPlaceholder[] = [
  {
    id: "training-participants",
    audience: "Training participants",
    invitation:
      "Completed one of our ETAP trainings? Tell other engineers what the training helped you do.",
    hint: "Share the course, what you built, and what changed in your work.",
  },
  {
    id: "clients",
    audience: "Clients",
    invitation:
      "Worked with JP Smart Solutions Ltd on a power system study or design? Share what the work changed for your plant or project.",
    hint: "Share the project, the findings, and the result.",
  },
  {
    id: "conference-community",
    audience: "Conference & community",
    invitation:
      "Met JP Smart Solutions Ltd at ICEPT 2026 or in the engineering community? Share your experience.",
    hint: "Share where you met JP Smart Solutions Ltd and what stood out.",
  },
];

// Achievements, NOT reviews. Every fact here is verified from JP Smart Solutions
// Ltd's own Facebook Page posts (read 7 Dec 2026). They are kept clearly separate
// from the review carousel and are labelled as achievements.
export interface TestimonialAchievement {
  value: string;
  label: string;
  detail: string;
  icon: "award" | "training" | "solar";
  blogUrl: string;
}

export const achievements: TestimonialAchievement[] = [
  {
    value: "5 days",
    label: "Training for NIEEE student & graduate members at ICEPT 2026",
    detail:
      "JP Smart Solutions Ltd delivered a 5-day training for student and graduate members of the Nigerian Institute of Electrical and Electronic Engineers (NIEEE) at ICEPT 2026, Port Harcourt, 14–16 Oct 2026.",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/icept-2026-nieee-training",
    icon: "training",
  },
  {
    value: "12 days",
    label: "Advanced Training on Power System Protection completed",
    detail:
      "Completed 9 December 2025, covering protection, coordination, arc flash and more.",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/advanced-training-power-system-protection",
    icon: "training",
  },
  {
    value: "10 days",
    label: "Advanced Training on Power System Optimization completed",
    detail:
      "Completed 23 September 2026, with participants working on real projects.",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/power-system-optimization-training",
    icon: "training",
  },
  {
    value: "100 kW",
    label: "Solar PV system designed & simulated",
    detail:
      "100 kW array with Jinko Solar 620W modules, two inverters (50 kVA and 30 kVA), battery storage and grid connection, producing 150 MWh a year.",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/solar-pv-system-design-simulation",
    icon: "solar",
  },
];
