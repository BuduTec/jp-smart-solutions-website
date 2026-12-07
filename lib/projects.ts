// Projects and team content — verified ONLY from the JP Smart Solutions Ltd
// Facebook Page (https://www.facebook.com/JPSmartSolutionsLtd), read 7 Dec 2026.
// Nothing here is invented: no testimonials (the Page has none), no client
// names (the Page never gives them), no team members beyond the one verified.
// Images are hosted on Supabase Storage (site-assets bucket, projects/ prefix).

export const projectImageBase =
  "https://wloxgtyqwktyksgqiitu.supabase.co/storage/v1/object/public/site-assets/projects";

export type ProjectCategory =
  | "Power System Studies"
  | "Solar & Design"
  | "Conference"
  | "Training";

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "Power System Studies",
  "Solar & Design",
  "Conference",
  "Training",
];

export interface ProjectStat {
  label: string;
  value: string;
}

export interface ProjectStudy {
  title: string;
  date: string;
  findings: string[];
  recommendation: string;
  images: string[];
  postUrl: string;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  dateLabel: string;
  summary: string;
  description: string;
  stats: ProjectStat[];
  images: string[];
  postUrl: string;
  studies?: ProjectStudy[];
}

function img(name: string) {
  return `${projectImageBase}/${name}`;
}

export const projects: Project[] = [
  {
    slug: "cement-plant-power-system-assessment",
    title: "Cement Plant Power System Assessment",
    category: "Power System Studies",
    dateLabel: "Aug – Sep 2026",
    summary:
      "Four engineering studies — load flow, short-circuit, protection and arc flash — on a cement plant's 33/11 kV substation, 11 kV distribution network and 415 V switchboards.",
    description:
      "A full power system assessment of a cement plant: a 33/11 kV substation, an 11 kV distribution network and 415 V switchboards supplying crushers, mills, kilns and packing plants. The assessment covered four studies — load flow, short-circuit, protection and coordination, and arc flash — each with findings and recommendations.",
    stats: [
      { label: "Highest fault current", value: "26.5 kA" },
      { label: "Highest incident energy", value: "12.5 cal/cm²" },
      { label: "Total losses", value: "2.5% of load" },
      { label: "Studies completed", value: "4" },
    ],
    images: [
      img("cement-loadflow-1.jpg"),
      img("cement-shortcircuit-1.jpg"),
      img("cement-protection-1.jpg"),
      img("cement-arcflash-1.jpg"),
      img("cement-loadflow-2.jpg"),
      img("cement-shortcircuit-2.jpg"),
      img("cement-protection-2.jpg"),
      img("cement-arcflash-2.jpg"),
    ],
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid0ZaEcsgUE8BJpmbSQ6MCsvFaX1mvV86Si1AfV1WHb446UUAEjUYLJ5J5FvcVmanUYl",
    studies: [
      {
        title: "Load Flow Analysis",
        date: "27 Aug 2026",
        findings: [
          "Most buses operated within 0.95–1.05 pu.",
          "Two buses fell below 0.95 pu — undervoltage.",
          "Total losses were 2.5% of load.",
          "Cause: long cable runs and high loads.",
        ],
        recommendation: "Install capacitor banks.",
        images: [img("cement-loadflow-1.jpg"), img("cement-loadflow-2.jpg")],
        postUrl:
          "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid0ZaEcsgUE8BJpmbSQ6MCsvFaX1mvV86Si1AfV1WHb446UUAEjUYLJ5J5FvcVmanUYl",
      },
      {
        title: "Short-Circuit Analysis",
        date: "1 Sep 2026",
        findings: [
          "Method: IEC 60909.",
          "Highest fault current: 26.5 kA at the 415 V main switchboard.",
          "Most buses: 10–20 kA.",
          "Two breakers undersized.",
        ],
        recommendation: "Replace the undersized breakers.",
        images: [img("cement-shortcircuit-1.jpg"), img("cement-shortcircuit-2.jpg")],
        postUrl:
          "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02nEnKaqZJkGPGjxPDgWZAJNyjKF7h4hS3jhAdYTyJeQLGFNVKnyyacKmJQqcCz6Pul",
      },
      {
        title: "Protection & Coordination Assessment",
        date: "3 Sep 2026",
        findings: [
          "Several relays were not coordinated — upstream devices tripped before downstream ones, causing unnecessary outages.",
          "Some breakers were undersized.",
        ],
        recommendation: "Adjust relay settings and replace undersized breakers.",
        images: [img("cement-protection-1.jpg"), img("cement-protection-2.jpg")],
        postUrl:
          "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02Hse91rEKna3CvhybSyAxmPGDcVhezfKmX1kaLgJR79Cq4VdUJifgVtaz8nwxuForl",
      },
      {
        title: "Arc Flash Assessment",
        date: "7 Sep 2026",
        findings: [
          "Method: IEEE 1584.",
          "Highest incident energy: 12.5 cal/cm² at the 415 V main switchboard.",
          "Most buses below 8 cal/cm².",
          "Arc flash boundary: 1.0–3.5 m.",
        ],
        recommendation:
          "Reduce clearing time, use arc-resistant switchgear, provide PPE and labelling.",
        images: [img("cement-arcflash-1.jpg"), img("cement-arcflash-2.jpg")],
        postUrl:
          "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid0rmm5QrDfrNZQnsunfpjvZymxH6TG2v8oxTrji2xXY3noKznZDYgAVipHJN2RxJzHl",
      },
    ],
  },
  {
    slug: "solar-pv-system-design-simulation",
    title: "Solar PV System Design & Simulation",
    category: "Solar & Design",
    dateLabel: "1 Aug 2026",
    summary:
      "Design and simulation of a 100 kW solar PV array with battery storage and grid connection, producing 150 MWh a year.",
    description:
      "Design and simulation of a 100 kW solar PV array using Jinko Solar 620W modules, a 100 kW inverter, battery storage and a grid connection. The work covered load analysis, PV array sizing, inverter sizing, battery sizing and performance analysis.",
    stats: [
      { label: "Array size", value: "100 kW" },
      { label: "Annual energy production", value: "150 MWh" },
      { label: "Modules", value: "Jinko Solar 620W" },
    ],
    images: [img("solar-pv-1.jpg"), img("solar-pv-2.jpg")],
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02R9JQb7d4P7muP1uh4x8U1ymbtgbv6mKXnczG8WPWrycFExQUtaFs2FGHe1GwV8iml",
  },
  {
    slug: "icept-2026-conference",
    title: "ICEPT 2026 Conference",
    category: "Conference",
    dateLabel: "14–16 Oct 2026 · Port Harcourt",
    summary:
      "JP presented two papers at the International Conference on Engineering and Power Technology in Port Harcourt.",
    description:
      "JP Smart Solutions presented two papers at the International Conference on Engineering and Power Technology (ICEPT 2026) in Port Harcourt, 14–16 October 2026: “Power System Protection and Coordination: A Case Study of a Cement Plant” and “Reliability Assessment of Power Systems Using ETAP Software”.",
    stats: [
      { label: "Papers presented", value: "2" },
      { label: "Conference days", value: "3" },
      { label: "Location", value: "Port Harcourt" },
    ],
    images: [img("icept-1.jpg"), img("icept-2.jpg")],
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid0NmG5dQBCCGfDSb3wf23UCtSkeLtzv9crNK3UyAdhkU6e8Md8SEzKbkRoRFwnejiHl",
  },
  {
    slug: "corporate-training-protection-coordination",
    title: "Corporate Training — Power System Protection & Coordination",
    category: "Training",
    dateLabel: "5–8 Oct 2026",
    summary:
      "A 4-day corporate training for a cement company: load flow, short-circuit, protection and arc flash, using ETAP — with participants working on a real cement plant power system.",
    description:
      "A 4-day corporate training on Power System Protection & Coordination for a cement company, 5–8 October 2026, covering load flow, short-circuit, protection and coordination, and arc flash using ETAP. Participants worked on a real cement plant power system in groups and presented their findings.",
    stats: [
      { label: "Duration", value: "4 days" },
      { label: "Topics covered", value: "4" },
      { label: "Tool", value: "ETAP" },
    ],
    images: [img("corporate-training-1.jpg"), img("corporate-training-2.jpg")],
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02EaCHXLYJWpqVicakwc3fC6bef94VPBAVXegMwG3Py5dFU2vPEw7BVH6YBEzkmeFgl",
  },
  {
    slug: "power-system-optimization-training",
    title: "Power System Optimization Training",
    category: "Training",
    dateLabel: "Completed 23 Sep 2026",
    summary:
      "A 10-day Advanced Training on Power System Optimization using ETAP, with participants working on real projects including a cement plant power system and a distribution system.",
    description:
      "A 10-day Advanced Training on Power System Optimization using ETAP, completed 23 September 2026. Participants worked on real projects, including a cement plant power system and a distribution system.",
    stats: [
      { label: "Duration", value: "10 days" },
      { label: "Tool", value: "ETAP" },
      { label: "Hands-on work", value: "Real projects" },
    ],
    images: [img("optimization-training-1.jpg")],
    postUrl:
      "https://www.facebook.com/JPSmartSolutionsLtd/posts/pfbid02973qJ2RtNX7pUA3KsJUTj53bdBhfaaCsWGmfoJmiTB4ssRYmcMHfengQtyq8bDLil",
  },
];

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  education: string;
  location: string;
  photo: string;
  profileUrl: string;
  expertise: string[];
}

// Only ONE team member is verified on the JP Facebook Page. Do not add others.
export const teamMembers: TeamMember[] = [
  {
    name: "Jesse Ekwe",
    role: "Director, JP Smart Solutions Ltd",
    bio: "Specialist in Power System Design, Analysis, and Protection.",
    education: "Rivers State University",
    location: "Port Harcourt, Rivers State",
    photo: img("team-jesse-ekwe.jpg"),
    profileUrl: "https://facebook.com/profile.php?id=100009400480286",
    expertise: [
      "Power System Design",
      "Power System Analysis",
      "Power System Protection",
      "Trainings and Certifications",
      "Project Management",
    ],
  },
];
