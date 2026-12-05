export interface HeroSlide {
  id: number;
  image: string;
  badge: string;
  title: string;
  highlight: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductItem {
  id: string;
  category: "motors" | "gearboxes" | "geared-motors";
  categoryLabel: string;
  title: string;
  shortDescription: string;
  overview: string;
  image: string;
  gallery?: string[];
  badge: string;
  highlights: string[];
  technicalSpecs: ProductSpecRow[];
  features?: string[];
  models?: string[];
  reductionRatio?: string;
  applications: string[];
}

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName: "award" | "shield" | "cog" | "zap" | "layers" | "headphones";
}

export interface IndustryItem {
  title: string;
  description: string;
  image: string;
}

export const COMPANY_INFO = {
  name: "AMPROK INDUSTRIES PRIVATE LIMITED",
  shortName: "AMPROK",
  tagline: "POWERING INDUSTRIES. DRIVING PERFORMANCE.",
  subTagline:
    "Industrial Electric Motors | Energy Efficient Motors | Worm Gearboxes | Helical Gearboxes | Gear Motors",
  phone: "+91 84382 93939",
  phoneHref: "tel:+918438293939",
  email: "amprokinduspvtltd@gmail.com",
  emailHref: "mailto:amprokinduspvtltd@gmail.com",
  website: "www.amprok.co.in",
  websiteUrl: "https://www.amprok.co.in",
  registeredAddress: {
    label: "Registered Address",
    company: "AMPROK INDUSTRIES PRIVATE LIMITED",
    line1: "907/B2, Rayarpalayam, Somanur Road, Karumathampatti,",
    line2: "Coimbatore, Avanashi, Tamil Nadu – 641659",
  },
  warehouseAddress: {
    label: "Warehouse Address",
    company: "AMPROK INDUSTRIES PRIVATE LIMITED",
    line1: "No. 13-1, Maruthamalai Gounder Layout, R.K. Puram,",
    line2: "Ganapathi, Coimbatore, Tamil Nadu – 641006",
  },
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    image: "/images/hero/hero-1.png",
    badge: "Industrial Electric Motors",
    title: "POWERING INDUSTRIES.",
    highlight: "DRIVING PERFORMANCE.",
    description:
      "Welcome to AMPROK INDUSTRIES PRIVATE LIMITED — your trusted brand for industrial electric motors and power transmission solutions engineered for reliability and long-lasting durability.",
    ctaLabel: "Explore Products",
    ctaHref: "#products",
  },
  {
    id: 2,
    image: "/images/hero/hero-2.png",
    badge: "IE2 / IE3 / IE4 Precision Windings",
    title: "ENGINEERING RELIABILITY.",
    highlight: "BUILDING EXCELLENCE.",
    description:
      "Precision copper-wound stators and Class 'F' insulation systems built to IS 12615 & IEC standards for continuous S1 industrial duty.",
    ctaLabel: "About AMPROK",
    ctaHref: "#about",
  },
  {
    id: 3,
    image: "/images/hero/hero-3.png",
    badge: "NMRV Worm Gearboxes",
    title: "COMPACT TORQUE.",
    highlight: "SMOOTH TRANSMISSION.",
    description:
      "Lightweight all-aluminum NMRV worm gearboxes with universal mounting and reduction ratios from 7.5:1 to 100:1 for conveyors and automation.",
    ctaLabel: "View Gearboxes",
    ctaHref: "#products",
  },
  {
    id: 4,
    image: "/images/hero/hero-4.png",
    badge: "In-Line Helical Gearboxes",
    title: "HIGH TORQUE OUTPUT.",
    highlight: "QUIET PRECISION.",
    description:
      "Robust cast iron inline helical gearboxes featuring precision-ground helical gears and reduction ratios from 3.50:1 to 160:1.",
    ctaLabel: "Technical Specs",
    ctaHref: "#products",
  },
  {
    id: 5,
    image: "/images/hero/hero-5.png",
    badge: "Integrated Geared Motors",
    title: "COMPLETE POWER",
    highlight: "TRANSMISSION SOLUTIONS.",
    description:
      "Seamless integration of AMPROK electric motors with worm and helical gearboxes — ready for heavy-duty continuous industrial operation.",
    ctaLabel: "Request a Quote",
    ctaHref: "#contact",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "About AMPROK",
  heading: "ENGINEERING RELIABILITY. BUILDING INDUSTRIAL EXCELLENCE.",
  paragraphs: [
    "AMPROK Industries Pvt. Ltd. is an industrial motor and gearbox brand focused on delivering quality-driven products for diverse industrial applications. We develop our product portfolio through a commitment to engineering standards, manufacturing quality and customer requirements.",
    "Our range includes three-phase and single-phase electric motors, IE2, IE3 & IE4 energy-efficient motors, worm gearboxes, helical gearboxes and integrated gear motors.",
    "Through our own-brand and OEM manufacturing approach, we aim to deliver reliable, competitive and application-oriented solutions to customers across India and international markets.",
  ],
  commitmentTitle: "Our Commitment",
  commitmentText:
    "To build AMPROK into a recognized industrial brand through product quality, engineering excellence, innovation and customer satisfaction.",
  stats: [
    { value: "0.18 – 37 kW", label: "Motor Power Range" },
    { value: "IE2 / IE3 / IE4", label: "Energy Efficiency" },
    { value: "Up to 160:1", label: "Gear Reduction Ratios" },
    { value: "IP55 – IP66", label: "Ingress Protection" },
  ],
};

export const PRODUCTS: ProductItem[] = [
  {
    id: "three-phase-ac-induction-motors",
    category: "motors",
    categoryLabel: "Electric Motors",
    title: "Three Phase AC Induction Motors",
    shortDescription:
      "Engineered for reliable performance, high efficiency and long service life across diverse industrial applications.",
    overview:
      "AMPROK offers a comprehensive range of three-phase AC induction motors, engineered for reliable performance, high efficiency and long service life across diverse industrial applications.",
    image: "/images/products/three-phase-motor.png",
    gallery: [
      "/images/products/three-phase-motor.png",
      "/images/products/flange-motor.png",
    ],
    badge: "Frame 63 – 225 | 0.18 – 37 kW",
    highlights: [
      "AC Squirrel Cage Induction Motor (IE2 / IE3 / IE4)",
      "Duty S1 / Continuous operation up to 50°C ambient",
      "IP55 / IP65 / IP66 protection with Class 'F' insulation",
    ],
    technicalSpecs: [
      { label: "Type", value: "AC Squirrel Cage Induction Motor" },
      { label: "Frame", value: "63 to 225" },
      { label: "Rated Power", value: "0.18 kW to 37 kW" },
      { label: "Rated Speed", value: "3000, 1500, 1000, 760 RPM" },
      { label: "Frequency Variation", value: "50 Hz (±5%)" },
      { label: "Voltage Variation", value: "415V or 230V (±10%)" },
      { label: "Cooling Method", value: "IC 411 (Shaft Mounted Fan)" },
      { label: "Degree of Protection", value: "IP55 / IP65 / IP66" },
      { label: "Duty", value: "S1 / Continuous" },
      { label: "Ambient Temperature", value: "50°C" },
      { label: "Insulation Class", value: 'Class "F"' },
      {
        label: "Direction of Rotation",
        value: "Clockwise & anticlockwise as seen from Drive End Side",
      },
      { label: "Altitude", value: "Lower than 1000 meters Above Sea Level" },
    ],
    applications: [
      "Pumps",
      "Compressors",
      "Conveyors",
      "Fans & Blowers",
      "Machine Tools",
      "General Industrial Machinery",
    ],
  },
  {
    id: "brake-motor-cast-iron",
    category: "motors",
    categoryLabel: "Brake Motors",
    title: "Brake Motor Cast Iron",
    shortDescription:
      "Robust cast iron brake motors with integrated electromagnetic DC braking for precise stopping and holding torque.",
    overview:
      "AMPROK offers a robust range of cast iron brake motors, engineered for reliable braking performance, precise stopping and safe operation in demanding industrial environments. Designed with an integrated electromagnetic braking system, these motors ensure controlled stopping, holding torque and dependable operation.",
    image: "/images/products/brake-motor.png",
    badge: "Frame 71 – 160L | 0.18 – 11.0 kW",
    highlights: [
      "Integrated DC electromagnetic braking system",
      "Heavy-duty Cast Iron frame (71 to 160L)",
      "S4 Duty cycle engineered for rapid start-stop applications",
    ],
    technicalSpecs: [
      { label: "Type", value: "AC Squirrel Cage Induction Motor" },
      { label: "Frame", value: "71 to 160L Cast Iron" },
      { label: "Rated Power", value: "0.18 kW to 11.0 kW" },
      { label: "Brake Supply", value: "DC" },
      { label: "Rated Speed", value: "3000, 1500, 1000 RPM" },
      { label: "Frequency Variation", value: "50 Hz (±5%)" },
      { label: "Voltage Variation", value: "415V or 230V (±10%)" },
      { label: "Cooling Method", value: "IC 411 (Shaft Mounted Fan)" },
      { label: "Degree of Protection", value: "IP55" },
      { label: "Duty", value: "S4" },
      { label: "Ambient Temperature", value: "50°C" },
      { label: "Insulation Class", value: 'Class "F"' },
      {
        label: "Direction of Rotation",
        value: "Clockwise & anticlockwise as seen from Drive End Side",
      },
    ],
    applications: [
      "Cranes & Hoists",
      "Elevators",
      "Conveyors",
      "Packaging Machinery",
      "Textile Machinery",
      "Material Handling Systems",
      "Industrial Automation",
    ],
  },
  {
    id: "single-phase-ac-induction-motors",
    category: "motors",
    categoryLabel: "Single Phase Motors",
    title: "Single Phase AC Induction Motors",
    shortDescription:
      "Dependable starting performance and efficient operation for commercial, agricultural, and light industrial machinery.",
    overview:
      "AMPROK offers a reliable range of single-phase AC induction motors, designed for efficient operation, dependable starting performance and long service life. Suitable for domestic, commercial and light industrial applications.",
    image: "/images/products/single-phase-motor.png",
    badge: "Frame 80 – 112 | 0.37 – 2.20 kW",
    highlights: [
      "High starting torque & smooth continuous S1 operation",
      "IP55 / IP65 / IP66 weatherproof enclosure options",
      "Class 'F' insulation with 50°C ambient rating",
    ],
    technicalSpecs: [
      { label: "Type", value: "AC Squirrel Cage Induction Motor" },
      { label: "Frame", value: "80 to 112" },
      { label: "Rated Power", value: "0.37 kW to 2.20 kW" },
      { label: "Rated Speed", value: "3000, 1500, 1000, 760 RPM" },
      { label: "Frequency Variation", value: "50 Hz (±5%)" },
      { label: "Voltage Variation", value: "415V or 230V (±10%)" },
      { label: "Cooling Method", value: "IC 411 (Shaft Mounted Fan)" },
      { label: "Degree of Protection", value: "IP55 / IP65 / IP66" },
      { label: "Duty", value: "S1 / Continuous" },
      { label: "Ambient Temperature", value: "50°C" },
      { label: "Insulation Class", value: 'Class "F"' },
      {
        label: "Direction of Rotation",
        value: "Clockwise & anticlockwise as seen from Drive End Side",
      },
    ],
    applications: [
      "Water Pumps",
      "Compressors",
      "Agricultural Equipment",
      "Small Machinery",
      "Blowers & Fans",
      "Commercial Equipment",
    ],
  },
  {
    id: "nmrv-worm-gearboxes",
    category: "gearboxes",
    categoryLabel: "Worm Gearboxes",
    title: "NMRV Worm Gearboxes",
    shortDescription:
      "Compact, lightweight all-aluminum worm gearboxes with universal mounting and smooth speed reduction.",
    overview:
      "AMPROK offers a versatile range of NMRV worm gearboxes, designed for compact installation, smooth power transmission and reliable speed reduction. Manufactured for durability and consistent performance, these gearboxes provide flexible mounting solutions for a wide range of industrial applications.",
    image: "/images/products/nmrv-worm-gearbox.jpg",
    badge: "Models 30 – 150 | Ratio 7.5:1 – 100:1",
    highlights: [
      "All-aluminum corrosion-resistant housing",
      "High-tensile bronze wheel & hardened ground worm shaft",
      "Shipped oil-filled with universal multi-side mounting",
    ],
    technicalSpecs: [
      { label: "Models", value: "30, 40, 50, 63, 75, 90, 110, 130, 150" },
      { label: "Single Reduction Ratio", value: "From 7.5:1 to 100:1" },
      { label: "Housing Material", value: "Lightweight All-Aluminum Alloy" },
      { label: "Worm Wheel", value: "High Tensile Strength Bronze" },
      { label: "Lubrication", value: "Shipped Oil-Filled & Ready to Use" },
      { label: "Sealing", value: "Double Lip Oil Seals" },
    ],
    features: [
      "Compact, lightweight all-aluminum design resists rust and corrosion.",
      "High tensile strength bronze wheel for extended wear life.",
      "Hardened and ground integral worm and shaft.",
      "Double lip oil seals guard against oil leakage and prevent dirt from entering.",
      "Shipped oil filled and ready to use.",
      "Universal mounting with mounting holes on top, bottom and sides — no bolt-on base required.",
    ],
    models: ["30", "40", "50", "63", "75", "90", "110", "130", "150"],
    reductionRatio: "7.5:1 to 100:1",
    applications: [
      "Conveyors",
      "Packaging Machinery",
      "Material Handling Systems",
      "Mixers",
      "Food Processing Equipment",
      "Automation Systems",
      "Industrial Machinery",
    ],
  },
  {
    id: "inline-helical-gearbox",
    category: "gearboxes",
    categoryLabel: "Helical Gearboxes",
    title: "In-Line Helical Gearbox",
    shortDescription:
      "Premium cast iron inline helical gearboxes built for high torque output, low noise and continuous-duty operation.",
    overview:
      "AMPROK offers a premium range of inline helical gearboxes, engineered for efficient power transmission, high torque output and smooth, quiet operation. Featuring precision-engineered helical gears and a compact design, these gearboxes deliver excellent performance, reliability and durability for demanding industrial applications.",
    image: "/images/products/inline-helical-gearbox.jpg",
    badge: "Models H-10 – 90 | Ratio 3.50:1 – 160:1",
    highlights: [
      "High-efficiency precision-engineered helical gears",
      "Robust cast iron housing with low noise & vibration",
      "Compatible with IEC standard motors (Foot & Flange)",
    ],
    technicalSpecs: [
      { label: "Models", value: "H-10, 20, 30, 40, 50, 60, 70, 80, 90" },
      { label: "Single Reduction Ratio", value: "From 3.50:1 to 160:1" },
      { label: "Configuration", value: "Compact Inline Shaft" },
      { label: "Housing", value: "Robust Cast Iron Housing" },
      { label: "Mounting Options", value: "Foot and Flange Mounting" },
      { label: "Motor Compatibility", value: "Compatible with IEC Standard Motors" },
    ],
    features: [
      "High-efficiency helical gear design",
      "Compact inline shaft configuration",
      "High torque transmission capacity",
      "Low noise and vibration",
      "Robust cast iron housing",
      "Multiple reduction ratios",
      "Foot and flange mounting options",
      "Solid shaft output",
      "Compatible with IEC standard motors",
      "Reliable continuous-duty operation",
    ],
    models: ["H-10", "20", "30", "40", "50", "60", "70", "80", "90"],
    reductionRatio: "3.50:1 to 160:1",
    applications: [
      "Conveyors",
      "Mixers & Crushers",
      "Material Handling Equipment",
      "Packaging Machinery",
      "Processing Plants",
      "Textile Machinery",
      "Industrial Automation",
    ],
  },
  {
    id: "integrated-geared-motors",
    category: "geared-motors",
    categoryLabel: "Gear Motors",
    title: "Integrated Geared Motors",
    shortDescription:
      "Factory-coupled AMPROK induction motors with NMRV worm or helical gearboxes for turnkey drive performance.",
    overview:
      "AMPROK Integrated Geared Motors combine our high-efficiency AC induction motors with precision NMRV worm or inline helical gearboxes into a single, compact, factory-aligned drive assembly for maximum torque density and zero alignment hassle.",
    image: "/images/products/geared-motor.png",
    badge: "Motor + Gearbox Drive Unit",
    highlights: [
      "Factory-aligned IEC flange-coupled motor & reducer",
      "Available with Three Phase, Single Phase & Brake Motors",
      "Compact footprint with high torque & low maintenance",
    ],
    technicalSpecs: [
      { label: "Motor Options", value: "Three Phase / Single Phase / Brake Motor" },
      { label: "Gearbox Options", value: "NMRV Worm (30–150) / Helical (H-10–90)" },
      { label: "Power Range", value: "0.18 kW to 37 kW" },
      { label: "Protection", value: "IP55 / IP65 / IP66" },
      { label: "Duty", value: "S1 Continuous / S4 Brake Duty" },
      { label: "Insulation", value: 'Class "F"' },
    ],
    applications: [
      "Automated Conveyor Lines",
      "Food & Beverage Processing",
      "Packaging & Bottling Units",
      "Material Handling & Lifts",
      "Mixers & Agitators",
    ],
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: "Own Brand Identity",
    description:
      "Dedicated AMPROK-branded industrial motor and gearbox portfolio.",
    iconName: "award",
  },
  {
    title: "Quality Focus",
    description:
      "Focus on product quality, inspection and manufacturing consistency.",
    iconName: "shield",
  },
  {
    title: "Engineering Solutions",
    description:
      "Products designed around practical industrial requirements.",
    iconName: "cog",
  },
  {
    title: "Energy Efficiency",
    description: "IE2, IE3 & IE4 energy-efficient motor solutions.",
    iconName: "zap",
  },
  {
    title: "Wide Product Range",
    description:
      "Motors, gearboxes and integrated gear motor solutions under one roof.",
    iconName: "layers",
  },
  {
    title: "Customer Support",
    description:
      "Responsive technical assistance and long-term business relationships.",
    iconName: "headphones",
  },
];

export const INDUSTRIES_LIST: IndustryItem[] = [
  {
    title: "Pumps & Compressors",
    description: "High-efficiency S1 continuous-duty motors built for fluid and air handling.",
    image: "/images/industries/pumps_manufacturing.png",
  },
  {
    title: "Material Handling & Conveyors",
    description: "Geared motors, NMRV worm reducers and brake motors for smooth transport.",
    image: "/images/industries/manufacturing_units.jpg",
  },
  {
    title: "Packaging & Automation",
    description: "Compact inline helical and brake motors for precise start-stop cycles.",
    image: "/images/industries/packaging_units.jpg",
  },
  {
    title: "Food Processing",
    description: "Corrosion-resistant aluminum worm gearboxes and IP65/IP66 protected drives.",
    image: "/images/industries/food_processing.jpg",
  },
  {
    title: "Textile Machinery",
    description: "Low-vibration, energy-saving IE2/IE3 motors for continuous textile mills.",
    image: "/images/industries/texttile.png",
  },
  {
    title: "Engineering & Machine Tools",
    description: "Precision-balanced squirrel cage motors for lathes, CNCs and industrial tools.",
    image: "/images/industries/engineering_industries.jpg",
  },
  {
    title: "Steel Plants & Foundries",
    description: "Heavy-duty cast iron motors and helical drives for harsh environments.",
    image: "/images/industries/steel_plants.png",
  },
  {
    title: "Industrial Automation Integrators",
    description: "OEM-ready drive assemblies tailored for turnkey automation lines.",
    image: "/images/industries/industrial_automation_integrator.jpg",
  },
];

export const VISION_MISSION = {
  vision: {
    title: "OUR VISION",
    text: "To establish AMPROK as a trusted industrial brand in electric motors and power transmission solutions, recognized for quality, reliability and engineering excellence.",
  },
  mission: {
    title: "OUR MISSION",
    text: "To develop and deliver dependable industrial products that improve operational efficiency, support industrial productivity and create long-term customer value.",
  },
};
