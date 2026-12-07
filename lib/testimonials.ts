// Testimonials — honest placeholders, NOT real reviews.
//
// READ THIS BEFORE ADDING ANYTHING:
// JP's Facebook Page has NO reviews ("Not yet rated (0 reviews)") and no usable
// testimonial quotes. The only external comment on the whole Page is one person
// saying "Well said" — that is not a testimonial and is NOT used here.
//
// So this file holds NO quotes. The carousel shows clearly-marked invitation cards
// (placeholders) until JP supplies real reviews. A placeholder card has NO name,
// NO photo, NO company and NO star rating, and its text is an invitation addressed
// to the visitor — never a sentence written as if a client said it.
//
// ADDING A REAL REVIEW IS A ONE-LINE CHANGE: add an object to `reviews` below
// (quote, name, role, source, date, and the source post URL when there is one).
// As soon as `reviews` has at least one entry, the carousel shows the real
// reviews instead of the placeholders. Only add a review that a real person
// actually gave, with their permission, quoted word for word.

export interface TestimonialReview {
  quote: string;
  name: string;
  role: string; // e.g. "Training participant" or "Client" — only what is known
  source: string; // where the review came from, e.g. "Facebook"
  date: string;
  postUrl?: string;
}

// No real reviews yet. Do not add one unless a real person gave it.
export const reviews: TestimonialReview[] = [];

export interface TestimonialPlaceholder {
  id: string;
  audience: string; // who the open space is for — a label, not a person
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
      "Worked with JP on a power system study or design? Share what the work changed for your plant or project.",
    hint: "Share the project, the findings, and the result.",
  },
  {
    id: "conference-community",
    audience: "Conference & community",
    invitation:
      "Met JP at ICEPT 2026 or in the engineering community? Share your experience.",
    hint: "Share where you met JP and what stood out.",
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
  postUrl: string;
}

export const achievements: TestimonialAchievement[] = [
  {
    value: "5 days",
    label: "Training for NIEEE student & graduate members at ICEPT 2026",
    detail:
      "JP delivered a 5-day training for student and graduate members of the Nigerian Institute of Electrical and Electronic Engineers (NIEEE) at ICEPT 2026 — Port Harcourt, 14–16 Oct 2026.",
    icon: "training",
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid0NmG5dQBCCGfDSb3wf23UCtSkeLtzv9crNK3UyAdhkU6e8Md8SEzKbkRoRFwnejiHl",
  },
  {
    value: "12 days",
    label: "Advanced Training on Power System Protection completed",
    detail:
      "Completed 9 December 2025, covering protection, coordination, arc flash and more.",
    icon: "training",
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02P5Vq62KPoPvaXU1wz11RX3H1qdCKRKjjBx1vRQcRjyVonQLrb1MtYubvRWdeBvuwl",
  },
  {
    value: "10 days",
    label: "Advanced Training on Power System Optimization completed",
    detail:
      "Completed 23 September 2026, with participants working on real projects.",
    icon: "training",
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02973qJ2RtNX7pUA3KsJUTj53bdBhfaaCsWGmfoJmiTB4ssRYmcMHfengQtyq8bDLil",
  },
  {
    value: "100 kW",
    label: "Solar PV system designed & simulated",
    detail:
      "100 kW array with Jinko Solar 620W modules, battery storage and grid connection — 150 MWh a year.",
    icon: "solar",
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02R9JQb7d4P7muP1uh4x8U1ymbtgbv6mKXnczG8WPWrycFExQUtaFs2FGHe1GwV8iml",
  },
];
