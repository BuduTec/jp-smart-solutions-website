export const site = {
  name: "JP Smart Solutions Ltd",
  domain: "https://jpsmartsolutions.com",
  knowledgeHub: "https://blog.jpsmartsolutions.com",
  blog: "https://blog.jpsmartsolutions.com",
  phone: "+234 906 737 4854",
  whatsapp: "2349067374854",
  email: "",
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

const selar =
  "https://selar.com/m/jesse-ekwe1?currency=UGX";

export const courses = [
  {
    slug: "power-system-optimization-etap",
    title: "Power System Optimization Using ETAP Software",
    category: "ETAP & Power Systems",
    duration: "10 Days",
    mode: "Online",
    price: "UGX 1,434,672.44",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "etap-training",
    title: "ETAP Training",
    category: "ETAP",
    duration: "Online",
    mode: "Online",
    price: "UGX 1,260,550.07",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "power-system-analysis",
    title: "Training on Power System Analysis",
    category: "Power Systems",
    duration: "Online",
    mode: "Online",
    price: "UGX 782,410.39",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "etap-sld-modelling",
    title: "ETAP SLD Modelling",
    category: "ETAP",
    duration: "Online",
    mode: "Online",
    price: "UGX 1,086,681.09",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "power-system-design",
    title: "Training on Power System Design",
    category: "Power Systems",
    duration: "Online",
    mode: "Online",
    price: "UGX 463,650.50",
    image:
      "https://images.unsplash.com/photo-1509391366360-26959784a2767?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "power-system-protection",
    title: "Training on Power System Protection",
    category: "Protection",
    duration: "Online",
    mode: "Online",
    price: "UGX 869,344.88",
    image:
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "advanced-power-system-protection",
    title: "Advanced Training on Power System Protection",
    category: "Protection",
    duration: "Advanced",
    mode: "Online",
    price: "UGX 956,279.36",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "solar-pv-system-design",
    title: "Advanced Training on Solar PV System Design",
    category: "Solar PV",
    duration: "Intensive",
    mode: "Online",
    price: "UGX 434,672.44",
    image:
      "https://images.unsplash.com/photo-1509391366360-28959784a2767?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "solar-pv-systems",
    title: "Training on Solar PV Systems Design",
    category: "Solar PV",
    duration: "Online",
    mode: "Online",
    price: "UGX 463,650.60",
    image:
      "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e97?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
  {
    slug: "advanced-power-system-analysis",
    title: "Advanced Training on Power System Analysis",
    category: "Power Systems",
    duration: "Advanced",
    mode: "Online",
    price: "UGX 434,672.44",
    image:
      "https://images.unsplash.com/photo-1531058020387-3be344556be67?auto=format&fit=crop&w=1200&q=85",
    selar,
  },
];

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
