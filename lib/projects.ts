// Projects and team content, verified ONLY from JP Smart Solutions Ltd's own
// channels, read 7 Dec 2026: the Facebook Page
// (https://www.facebook.com/JPSmartSolutionsLtd) and the LinkedIn company page
// (https://www.linkedin.com/company/jp-smart-solutions-ltd) and Jesse Ekwe's
// LinkedIn profile (https://www.linkedin.com/in/jesse-ekwe), plus corrections
// given by Jesse Ekwe himself on 7 Dec 2026 (ICEPT was a 5-day NIEEE training,
// not paper presenting; corporate training was 5 days; his bio includes
// Optimization). Nothing here is invented: no testimonials (none exist), no
// client names (never given), no team members beyond the one verified.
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
  studies?: ProjectStudy[];
  blogUrl: string;
}

function img(name: string) {
  return `${projectImageBase}/${name}`;
}

export const projects: Project[] = [
  {
    slug: "cement-plant-power-system-assessment",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/cement-plant-power-system-assessment",
    title: "Cement Plant Power System Assessment",
    category: "Power System Studies",
    dateLabel: "Aug – Sep 2026",
    summary:
      "Four engineering studies: load flow, short-circuit, protection and arc flash, on a cement plant's 33/11 kV substation, 11 kV distribution network and 415 V switchboards.",
    description:
      "A full power system assessment of a cement plant: a 33/11 kV substation, an 11 kV distribution network and 415 V switchboards supplying crushers, mills, kilns and packing plants. The assessment covered four studies: load flow, short-circuit, protection and coordination, and arc flash, each with findings and recommendations.",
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
    studies: [
      {
        title: "Load Flow Analysis",
        date: "27 Aug 2026",
        findings: [
          "Most buses operated within 0.95–1.05 pu.",
          "Two buses fell below 0.95 pu, undervoltage.",
          "Total losses were 2.5% of load.",
          "Cause: long cable runs and high loads.",
        ],
        recommendation: "Install capacitor banks.",
        images: [img("cement-loadflow-1.jpg"), img("cement-loadflow-2.jpg")],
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
      },
      {
        title: "Protection & Coordination Assessment",
        date: "3 Sep 2026",
        findings: [
          "Several relays were not coordinated: upstream devices tripped before downstream ones, causing unnecessary outages.",
          "Some breakers were undersized.",
        ],
        recommendation: "Adjust relay settings and replace undersized breakers.",
        images: [img("cement-protection-1.jpg"), img("cement-protection-2.jpg")],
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
      },
    ],
  },
  {
    slug: "solar-pv-system-design-simulation",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/solar-pv-system-design-simulation",
    title: "Solar PV System Design & Simulation",
    category: "Solar & Design",
    dateLabel: "1 Aug 2026",
    summary:
      "Design and simulation of a 100 kW solar PV array with battery storage and grid connection, producing 150 MWh a year.",
    description:
      "Design and simulation of a 100 kW solar PV array using Jinko Solar 620W modules, two inverters, one 50 kVA and one 30 kVA, battery storage and a grid connection. The work covered load analysis, PV array sizing, inverter sizing, battery sizing and performance analysis.",
    stats: [
      { label: "Array size", value: "100 kW" },
      { label: "Inverters", value: "50 kVA + 30 kVA" },
      { label: "Annual energy production", value: "150 MWh" },
      { label: "Modules", value: "Jinko Solar 620W" },
    ],
    images: [img("solar-pv-1.jpg"), img("solar-pv-2.jpg")],
  },
  {
    slug: "icept-2026-conference",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/icept-2026-nieee-training",
    title: "ICEPT 2026 Conference",
    category: "Conference",
    dateLabel: "14–16 Oct 2026 · Port Harcourt",
    summary:
      "JP Smart Solutions Ltd delivered a 5-day training for student and graduate members of the Nigerian Institute of Electrical and Electronic Engineers (NIEEE) at ICEPT 2026 in Port Harcourt.",
    description:
      "At the International Conference on Engineering and Power Technology (ICEPT 2026) in Port Harcourt, 14–16 October 2026, JP Smart Solutions Ltd delivered a 5-day training for student and graduate members of the Nigerian Institute of Electrical and Electronic Engineers (NIEEE).",
    stats: [
      { label: "Training days", value: "5" },
      { label: "Audience", value: "NIEEE members" },
      { label: "Location", value: "Port Harcourt" },
    ],
    images: [img("icept-1.jpg"), img("icept-2.jpg")],
  },
  {
    slug: "corporate-training-protection-coordination",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/corporate-training-protection-coordination",
    title: "Corporate Training: Power System Protection & Coordination",
    category: "Training",
    dateLabel: "October 2026",
    summary:
      "A 5-day corporate training for a cement company: load flow, short-circuit, protection and arc flash, using ETAP, with participants working on a real cement plant power system.",
    description:
      "A 5-day corporate training on Power System Protection & Coordination for a cement company, in October 2026, covering load flow, short-circuit, protection and coordination, and arc flash using ETAP. Participants worked on a real cement plant power system in groups and presented their findings.",
    stats: [
      { label: "Duration", value: "5 days" },
      { label: "Topics covered", value: "4" },
      { label: "Tool", value: "ETAP" },
    ],
    images: [img("corporate-training-1.jpg"), img("corporate-training-2.jpg")],
  },
  {
    slug: "power-system-optimization-training",
    blogUrl: "https://blog.jpsmartsolutions.com/blog/power-system-optimization-training",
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
  },
];

