/**
 * Centralised business configuration for Gard Electromech.
 * Edit phone numbers, email, WhatsApp number, map URL, and social links here.
 * Any value updated in this file automatically updates across the header, footer,
 * contact page, WhatsApp button, enquiry links, and structured SEO metadata.
 */

export const siteConfig = {
  businessName: "Gard Electro-Mech",
  shortName: "GEM",
  tagline: "Making Better Tomorrow... with you",
  establishedYear: 2015,
  businessType: "Manufacturer",
  businessModel: "B2B & B2C Manufacturing & Product Enquiries",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.gardelectromech.com",

  seo: {
    defaultTitle: "Gard Electro-Mech | Electronics & Electrical Manufacturer in Gandhinagar",
    titleTemplate: "%s | Gard Electro-Mech",
    description:
      "Gard Electro-Mech is a Gandhinagar-based electronics and electrical components manufacturer established in 2015, manufacturing electronic buzzers, coils, water saver alarms, and LED lights.",
  },

  address: {
    label: "Address",
    line1: "1st Floor Plot A-35, GEMA F-10, GIDC Rd",
    line2: "Sector 25",
    locality: "Sector 25",
    city: "Gandhinagar",
    state: "Gujarat",
    postalCode: "382016",
    country: "India",
    full: "1st Floor Plot A-35, GEMA F-10, GIDC Rd, Sector 25, Gandhinagar, Gujarat 382016",
    short: "Sector 25, Gandhinagar, Gujarat 382016",
    plusCode: "6JVG+JH Gandhinagar, Gujarat",
  },

  gstNumber: "24APPPS9890C1Z9",

  contact: {
    contactPerson: "Gopal Sharma",
    phoneDisplay: "+91 88498 95029",
    phoneHref: "+918849895029",
    isPhonePlaceholder: false,

    /** WhatsApp business number (country code + digits only, no "+" or spaces) */
    whatsappNumber: "918849895029",
    isWhatsappPlaceholder: false,
    whatsappDefaultMessage:
      "Hello Gard Electro-Mech, I visited your website and would like to enquire about your products.",

    email: "gardelectromech@gmail.com",
    isEmailPlaceholder: false,
  },

  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=GARD%20Electro-Mech%2C%201st%20Floor%20Plot%20A-35%2C%20GEMA%20F-10%2C%20GIDC%20Rd%2C%20Sector%2025%2C%20Gandhinagar%2C%20Gujarat%20382016&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=GARD+Electro-Mech+1st+Floor+Plot+A-35+GEMA+F-10+GIDC+Rd+Sector+25+Gandhinagar+Gujarat+382016",
  },

  /**
   * Editable social media & directory links.
   * Set `enabled: true` and provide the real URL once verified.
   */
  socialLinks: [
    { name: "LinkedIn", href: "#", enabled: false },
    { name: "Instagram", href: "#", enabled: false },
    { name: "Facebook", href: "#", enabled: false },
    { name: "IndiaMART", href: "#", enabled: false },
  ],

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Industries / Applications", shortLabel: "Industries", href: "/industries" },
    { label: "Contact Us", href: "/contact" },
  ],

  heroHighlights: [
    {
      badge: "Heritage",
      badgeTone: "orange" as const,
      title: "Established 2015",
      description:
        "Manufacturing electronics and electrical components from Sector-25, GIDC Electronics Estate, Gandhinagar since 2015.",
    },
    {
      badge: "Catalogue",
      badgeTone: "blue" as const,
      title: "Multiple Product Categories",
      description:
        "Electronic buzzers, coils, water saver alarms, LED lights, and allied components.",
    },
    {
      badge: "Origin",
      badgeTone: "navy" as const,
      title: "Manufacturer in Gandhinagar",
      description:
        "Based at GIDC Electronics Estate, Sector-25, Gandhinagar, supporting both B2B and B2C enquiries.",
    },
    {
      badge: "Focus",
      badgeTone: "sky" as const,
      title: "Quality-Focused Manufacturing",
      description:
        "Committed to dependable products, clear communication, and long-term customer trust.",
    },
  ],

  whyChooseUs: [
    {
      title: "Manufacturer Direct",
      description: "Connect directly with the manufacturer for product details, quotes, and orders.",
      icon: "factory" as const,
      tag: "Direct Source",
    },
    {
      title: "Multiple Product Categories",
      description: "A diverse range of electronic and electrical products under one roof.",
      icon: "layers" as const,
      tag: "Wide Range",
    },
    {
      title: "Industry Experience",
      description: "Established in 2015 with dedicated focus on electronic component manufacturing.",
      icon: "award" as const,
      tag: "Est. 2015",
    },
    {
      title: "Customer Support",
      description: "Easy communication and responsive handling for B2B and B2C product enquiries.",
      icon: "headset" as const,
      tag: "Easy Enquiry",
    },
  ],

  aboutCopy: {
    heading: "About Gard Electro-Mech",
    description:
      "Gard Electro-Mech is a Gandhinagar-based electronics and electrical products manufacturer established in 2015. We manufacture a diverse range of electronic products, including buzzers, coils, water saver alarms and LED lighting solutions. Our focus is on delivering reliable products and building long-term business relationships with our customers.",
  },
} as const;

export type IndustryApplication = {
  id: string;
  title: string;
  description: string;
  icon: "building" | "cpu" | "gauge" | "lightbulb" | "droplets" | "wrench";
  relevantCategories: string[];
  typicalUseCases: string[];
};

/**
 * General application areas where these product categories are commonly used.
 * Note: Describes product use-cases only — does not assert specific client logos or contracts.
 */
export const industriesAndApplications: IndustryApplication[] = [
  {
    id: "residential-commercial",
    title: "Residential & Commercial Buildings",
    description:
      "Everyday water-saving alerts and energy-focused LED lighting solutions suited for homes, apartments, offices, and commercial complexes.",
    icon: "building",
    relevantCategories: ["Water Saver Alarm", "LED Lights"],
    typicalUseCases: [
      "Overhead water tank overflow alert installations",
      "Indoor B22 LED lighting for rooms and corridors",
      "Utility and common-area alert accessories",
    ],
  },
  {
    id: "water-management",
    title: "Water Management Systems",
    description:
      "Tank-level warning units and float valve assemblies designed to notify users promptly and support mindful water usage.",
    icon: "droplets",
    relevantCategories: ["Water Saver Alarm"],
    typicalUseCases: [
      "Domestic and housing-society tank monitoring",
      "Float-actuated water level sensing assemblies",
      "Retrofit alert upgrades for existing storage tanks",
    ],
  },
  {
    id: "electronic-devices-appliances",
    title: "Consumer Electronics & Appliances",
    description:
      "Core electronic components—including coils, acoustic buzzers, and alert modules—used across compact electrical devices and appliances.",
    icon: "cpu",
    relevantCategories: ["Electronic Buzzers", "Electronic Coils"],
    typicalUseCases: [
      "Internal control and signal circuit assemblies",
      "Audible notification tones and feedback alerts",
      "Inductive and electromagnetic circuit stages",
    ],
  },
  {
    id: "industrial-panels",
    title: "Control Panels & Machinery",
    description:
      "Panel-mounted buzzers, surface-mount hooters, and component assemblies suited for equipment signaling and electrical enclosures.",
    icon: "gauge",
    relevantCategories: ["Electronic Buzzers", "Electronic Coils"],
    typicalUseCases: [
      "Audible status and warning alerts on equipment panels",
      "Machine indicator hooter boxes",
      "Panel-mounted electromagnetic coil assemblies",
    ],
  },
  {
    id: "electrical-retail-distribution",
    title: "Electrical Supply & Wholesale",
    description:
      "Direct manufacturer enquiries for dealers, distributors, and electrical retailers sourcing lighting, alarms, and component lines.",
    icon: "lightbulb",
    relevantCategories: ["LED Lights", "Water Saver Alarm", "Electronic Buzzers"],
    typicalUseCases: [
      "Packaged LED bulbs and lighting enquiries",
      "Retail-ready water saver alarm kits",
      "Bulk component replenishment orders",
    ],
  },
  {
    id: "oem-custom-enquiries",
    title: "OEM & Component Buyers",
    description:
      "B2B buyers seeking direct communication with the manufacturer for recurring electronic and electrical component requirements.",
    icon: "wrench",
    relevantCategories: ["Electronic Coils", "Electronic Buzzers"],
    typicalUseCases: [
      "Direct quote requests with required quantities",
      "Multi-category electronic component sourcing",
      "Ongoing supply discussions with Gard Electro-Mech",
    ],
  },
];
