export const site = {
  name: "JP Smart Solutions Ltd",
  domain: "https://jpsmartsolutions.com",
  academy: "https://academy.jpsmartsolutions.com",
  logo: "https://wloxgtyqwktyksgqiitu.supabase.co/storage/v1/object/public/site-assets/jp-logo-transparent.png",
  logoDark: "https://wloxgtyqwktyksgqiitu.supabase.co/storage/v1/object/public/site-assets/jp-logo-dark.png",
  // Open Graph keeps the original opaque logo: a transparent PNG renders
  // unpredictably on unknown social-card backgrounds.
  logoOg: "https://wloxgtyqwktyksgqiitu.supabase.co/storage/v1/object/public/site-assets/jp-logo.png",
  favicon: "https://wloxgtyqwktyksgqiitu.supabase.co/storage/v1/object/public/site-assets/jp-favicon.png",
  knowledgeHub: "https://blog.jpsmartsolutions.com",
  blog: "https://blog.jpsmartsolutions.com",
  facebook: "https://www.facebook.com/JPSmartSolutionsLtd",
  youtube: "https://youtube.com/@jpsmartsolutionsltd",
  linkedin: "https://www.linkedin.com/company/jp-smart-solutions-ltd",
  phone: "+234 906 737 4854",
  phone2: "+234 908 270 1033",
  whatsapp: "2349067374854",
  email: "info@jpsmartsolutions.com",
  academyEmail: "academy@jpsmartsolutions.com",
  supportEmail: "support@jpsmartsolutions.com",
  ceoEmail: "jesse.ekwe@jpsmartsolutions.com",
  address: "Rumuruji Street, Rumuodara, Port Harcourt, Rivers State, Nigeria",
  hours: "Monday to Friday, 8:00 AM to 5:00 PM",
  areas: [
    "Port Harcourt",
    "Lagos",
    "Abuja",
    "Owerri",
    "Imo State",
    "Akwa Ibom",
  ],
};

export const services = [
  {
    slug: "power-system-design-analysis-protection",
    title: "Power System Design, Analysis & Protection",
    summary:
      "Engineering studies and protection solutions for electrical power systems, supporting safe, reliable and efficient system operation.",
    bullets: [
      "Load Flow Analysis",
      "Short-Circuit Analysis",
      "Transient Stability Analysis",
      "Motor Starting Analysis",
      "Relay Coordination",
    ],
  },
  {
    slug: "engineering-project-development-management",
    title: "Engineering Project Development & Management",
    summary:
      "Project development, installation and technical execution across electrical, instrumentation, fabrication, fire and gas and security systems.",
    bullets: [
      "Welding & Fabrication",
      "Electrical/Instrumentation Design & Installation",
      "Fire & Gas Detector Installation",
      "Security Systems Design & Installation",
    ],
  },
  {
    slug: "technical-procurement",
    title: "Procurement of Technical Equipment",
    summary:
      "Sourcing of mechanical, electrical and instrumentation equipment for engineering projects and industrial applications.",
    bullets: [
      "Process Tanks",
      "Pipes",
      "Pumps",
      "Electric Motors",
      "Drives",
      "Flow Meters",
      "Temperature Transmitters",
      "Pressure Transmitters",
    ],
  },
  {
    slug: "engineering-training-certification",
    title: "Engineering Training & Certification",
    summary:
      "Online practical engineering training for students, graduates and working professionals.",
    bullets: [
      "ETAP",
      "AutoCAD",
      "Automation & Instrumentation",
      "Industrial Electrical Installation",
      "Power System Studies",
    ],
  },
  {
    slug: "technical-services",
    title: "Technical Services",
    summary:
      "Maintenance, calibration, plant repair and process optimisation support for industrial systems.",
    bullets: [
      "Equipment Overhauling & Maintenance",
      "Plant Repairs",
      "Process Instrument Calibration",
      "Process Optimization",
    ],
  },
];

export const sale = {
  name: "Green Friday December Sale",
  headline: "Green Friday December Sale",
  offer: "Get 50% OFF all recorded video courses.",
  schedule: "Every Friday in December.",
  terms: "Discount is valid only on Fridays in December.",
};

export function whatsappMessage(course?: string) {
  const text = course
    ? `Hello JP Smart Solutions Ltd, I am interested in the "${course}" training. I found the training on your website and would like to know the current fee, next available session and registration details.`
    : "Hello JP Smart Solutions Ltd, I found your website and I would like to make an enquiry about your engineering services.";

  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export const locations: Record<
  string,
  {
    name: string;
    intro: string;
    body: string;
  }
> = {
  "port-harcourt": {
    name: "Port Harcourt",
    intro: "Engineering Services in Port Harcourt",
    body:
      "JP Smart Solutions Ltd is based in Rumuodara, Port Harcourt, Rivers State. The company provides power system engineering, technical services, engineering project support, technical procurement and professional engineering training.",
  },

  lagos: {
    name: "Lagos",
    intro: "Engineering Services for Clients in Lagos",
    body:
      "JP Smart Solutions Ltd provides engineering solutions and professional technical support for clients and organisations in Lagos, including power system studies, protection engineering, technical procurement and engineering training.",
  },

  abuja: {
    name: "Abuja",
    intro: "Engineering Services for Clients in Abuja",
    body:
      "JP Smart Solutions Ltd serves clients in Abuja with engineering consulting, technical procurement, power system analysis and protection services, as well as online engineering training.",
  },

  owerri: {
    name: "Owerri",
    intro: "Engineering Services for Clients in Owerri",
    body:
      "JP Smart Solutions Ltd provides engineering and technical services to clients in Owerri and surrounding areas, including power system studies, project support, technical services and professional training.",
  },

  "imo-state": {
    name: "Imo State",
    intro: "Engineering Services Across Imo State",
    body:
      "JP Smart Solutions Ltd provides engineering services and online professional training for clients and engineering professionals across Imo State.",
  },

  "akwa-ibom": {
    name: "Akwa Ibom",
    intro: "Engineering Services for Clients in Akwa Ibom",
    body:
      "JP Smart Solutions Ltd supports clients and engineering professionals in Akwa Ibom through power system engineering, technical services, project support, technical procurement and online training.",
  },
};

export const keywords = [
  "power system design Port Harcourt",
  "power system analysis Nigeria",
  "ETAP training Nigeria",
  "ETAP training Port Harcourt",
  "power system protection training Nigeria",
  "solar PV design training Nigeria",
  "electrical engineering company Port Harcourt",
  "electrical engineering services Port Harcourt",
  "engineering services Rumuodara",
  "industrial electrical engineering Nigeria",
  "relay coordination training",
  "load flow analysis Nigeria",
  "technical engineering procurement Nigeria",
  "short circuit analysis Nigeria",
];
