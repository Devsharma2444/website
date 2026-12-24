/**
 * Expandable Product Catalogue for Gard Electro-Mech.
 *
 * HOW TO ADD A NEW PRODUCT:
 * 1. Add its studio photo to `/public/images/` (e.g. `product-my-item.jpg`).
 * 2. Append a new object to the `products` array below using one of the existing
 *    `categoryId` values (or add a new category to `productCategories`).
 * 3. Every page (Home, /products, /products/[slug], Enquiry dropdown, sitemap)
 *    updates automatically from this single file.
 *
 * IMPORTANT: Do not add unverified specifications, certifications, or ratings.
 * Keep placeholder text clearly editable until exact factory datasheets are ready.
 */

export type ProductCategoryId =
  | "pcb"
  | "electronic-buzzers"
  | "electronic-coils"
  | "water-saver-alarm"
  | "led-lights";

export interface ProductCategory {
  id: ProductCategoryId;
  name: string;
  shortName: string;
  description: string;
  badgeTone: "blue" | "orange" | "navy" | "sky" | "emerald";
  featuredImage: string;
}

export interface ProductSpecification {
  label: string;
  value: string;
  /** True when the value is an editable placeholder waiting for verified factory data */
  isPlaceholder?: boolean;
}

export interface Product {
  slug: string;
  sku: string;
  name: string;
  categoryId: ProductCategoryId;
  shortDescription: string;
  overview: string;
  image: string;
  imageAlt: string;
  enquiryLabel: string;
  highlights: string[];
  applications: string[];
  specifications: ProductSpecification[];
  featured: boolean;
}

export const productCategories: ProductCategory[] = [
  {
    id: "pcb",
    name: "PCB (Printed Circuit Boards)",
    shortName: "PCB",
    description:
      "Electronic circuit boards and PCB-related manufacturing products.",
    badgeTone: "blue",
    featuredImage: "/images/product-pcb.jpg",
  },
  {
    id: "electronic-buzzers",
    name: "Electronic Buzzers",
    shortName: "Buzzers",
    description: "Electronic sound and alert components.",
    badgeTone: "orange",
    featuredImage: "/images/product-buzzer-hooter.jpg",
  },
  {
    id: "electronic-coils",
    name: "Electronic Coils",
    shortName: "Coils",
    description: "Coils and electromagnetic electronic components.",
    badgeTone: "navy",
    featuredImage: "/images/product-coils.jpg",
  },
  {
    id: "water-saver-alarm",
    name: "Water Saver Alarm",
    shortName: "Water Alarms",
    description:
      "Alarm systems designed for water-saving and water-level alert applications.",
    badgeTone: "sky",
    featuredImage: "/images/product-water-saver-alarm.jpg",
  },
  {
    id: "led-lights",
    name: "LED Lights",
    shortName: "LED Lights",
    description: "LED lighting products and related electrical components.",
    badgeTone: "emerald",
    featuredImage: "/images/product-led-lights.jpg",
  },
];

export const products: Product[] = [
  {
    slug: "printed-circuit-boards-pcb",
    sku: "GEM-PCB-01",
    name: "Printed Circuit Boards (PCB)",
    categoryId: "pcb",
    shortDescription:
      "Electronic circuit boards and PCB-related manufacturing products for varied electrical and electronic builds.",
    overview:
      "Gard Electro-Mech manufactures electronic circuit boards and PCB-related products tailored for customer enquiries across B2B and B2C applications. Share your board requirements or enquiry details directly with our team in Gandhinagar to discuss availability and specifications.",
    image: "/images/product-pcb.jpg",
    imageAlt:
      "Navy blue and emerald green bare and assembled Printed Circuit Boards (PCB) by Gard Electro-Mech",
    enquiryLabel: "PCB (Printed Circuit Boards)",
    highlights: [
      "Direct enquiry with the manufacturer",
      "Suitable for electronic and electrical product assemblies",
      "Available for discussion on recurring and batch requirements",
    ],
    applications: [
      "Consumer electronics and appliance control circuits",
      "Alert, alarm, and indicator modules",
      "General electrical sub-assemblies",
    ],
    specifications: [
      { label: "Board Type / Layers", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Substrate / Material", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Board Finish & Color", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Dimensions / Thickness", value: "As per customer requirement / confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Packaging & Lead Time", value: "Provided upon business enquiry", isPlaceholder: true },
    ],
    featured: true,
  },
  {
    slug: "gem-water-saver-alarm",
    sku: "GEM-WSA-01",
    name: "Water Saver Alarm",
    categoryId: "water-saver-alarm",
    shortDescription:
      "Wall-mount GEM Water Saver Alarm with power and tank-full indicators designed for water-level alert applications.",
    overview:
      "The GEM Water Saver Alarm features a ribbed wall-mount enclosure with a circular metallic speaker grille, dedicated Power On and Tank Full indicator windows, and clear front markings. It is built for water-saving and water-level alert applications in residential, commercial, and utility environments.",
    image: "/images/product-water-saver-alarm.jpg",
    imageAlt:
      "GEM Water Saver Alarm black wall-mount unit with Power On and Tank Full indicators and speaker grille",
    enquiryLabel: "Water Saver Alarm",
    highlights: [
      "Dedicated Power On and Tank Full visual indicator ports",
      "Integrated front speaker grille for clear audible alerts",
      "Compact ribbed wall-mount housing with GEM branding",
    ],
    applications: [
      "Residential overhead water storage tanks",
      "Apartments, societies, and commercial buildings",
      "Water-saving awareness and overflow alert setups",
    ],
    specifications: [
      { label: "Operating Voltage", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Alert Type / Sound Output", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Enclosure Material", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Mounting Style", value: "Wall-mount housing (dimensions to be updated)", isPlaceholder: true },
      { label: "Sensor Compatibility", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — B2B & B2C enquiries welcome", isPlaceholder: true },
    ],
    featured: true,
  },
  {
    slug: "gem-electronic-hooter",
    sku: "GEM-BZR-01",
    name: "GEM Electronic Hooter",
    categoryId: "electronic-buzzers",
    shortDescription:
      "Box-mounted electronic hooter unit with twin wire leads and slotted mounting base for audible alert setups.",
    overview:
      "The GEM Electronic Hooter pairs a top-mounted cylindrical acoustic module with a white vented mounting enclosure featuring side mounting slots and twin color-coded wire leads. Contact Gard Electro-Mech directly for exact voltage options and bulk order enquiries.",
    image: "/images/product-buzzer-hooter.jpg",
    imageAlt:
      "GEM Electronic Hooter featuring white vented mounting box, black cylindrical top buzzer, and red/black wire leads",
    enquiryLabel: "Electronic Buzzers — GEM Hooter",
    highlights: [
      "Top-mounted black cylindrical acoustic module secured with dual screws",
      "Vented white rectangular base with mounting slots",
      "Pre-attached red and black insulated lead wires",
    ],
    applications: [
      "Equipment and control panel audible alerts",
      "Warning and status indication setups",
      "General electrical and security alert uses",
    ],
    specifications: [
      { label: "Operating Voltage", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Sound Output / Tone", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Current Consumption", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Lead Wire Length", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Enclosure Dimensions", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
    ],
    featured: true,
  },
  {
    slug: "electronic-inductor-coils",
    sku: "GEM-COIL-01",
    name: "Electronic Coils (Drum-Core Inductors)",
    categoryId: "electronic-coils",
    shortDescription:
      "Yellow-sleeved drum-core electronic coils and electromagnetic components with dual tinned leads.",
    overview:
      "Gard Electro-Mech manufactures electronic coils and electromagnetic components for circuit boards and electrical devices. Pictured are yellow-sleeved radial/drum-core inductor coils with dual tinned leads. Please reach out with your component requirements for exact inductance and packaging details.",
    image: "/images/product-coils.jpg",
    imageAlt:
      "Yellow-sleeved drum-core electronic inductor coils with dual tinned metal leads manufactured by Gard Electro-Mech",
    enquiryLabel: "Electronic Coils",
    highlights: [
      "Yellow protective sleeve on drum-core body",
      "Dual tinned metal leads for circuit board mounting",
      "Direct manufacturer enquiries for component batches",
    ],
    applications: [
      "Printed circuit board assemblies and electronic modules",
      "Power and signal conditioning circuits",
      "General electrical and electromagnetic component needs",
    ],
    specifications: [
      { label: "Inductance / Coil Value", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Current Rating", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Core Type & Sleeve", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Lead Spacing / Dimensions", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Packaging Type", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
    ],
    featured: true,
  },
  {
    slug: "gem-led-bulbs",
    sku: "GEM-LED-01",
    name: "GEM LED Lights (B22 Bulbs)",
    categoryId: "led-lights",
    shortDescription:
      "White ribbed-housing LED bulbs with frosted diffuser domes and metallic B22 bayonet bases.",
    overview:
      "GEM LED bulbs combine a white ribbed heat-sink body, frosted spherical diffuser dome, and standard B22 bayonet-style metallic base. Reach out to Gard Electro-Mech for wattage options, color temperature availability, and retail or wholesale enquiry pricing.",
    image: "/images/product-led-lights.jpg",
    imageAlt:
      "GEM white B22 LED bulbs with ribbed heat-sink bodies and frosted diffuser domes",
    enquiryLabel: "LED Lights",
    highlights: [
      "Ribbed white housing profile with frosted diffuser dome",
      "Metallic B22 bayonet-style base configuration",
      "Available for B2B wholesale and individual enquiries",
    ],
    applications: [
      "Home and apartment interior lighting",
      "Shops, offices, and commercial spaces",
      "Electrical retail and distribution stock",
    ],
    specifications: [
      { label: "Wattage Options", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Color Temperature", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Input Voltage Range", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Base Type", value: "B22 style (other bases — confirm on enquiry)", isPlaceholder: true },
      { label: "Lumen Output / Warranty", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
    ],
    featured: true,
  },
  {
    slug: "panel-mount-electronic-buzzer",
    sku: "GEM-BZR-02",
    name: "Panel-Mount Electronic Buzzer",
    categoryId: "electronic-buzzers",
    shortDescription:
      "Compact round black electronic buzzer with twin screw-mount flanges and color-coded wire leads.",
    overview:
      "This compact circular electronic buzzer features a black molded housing with two integrated screw-mounting flanges, twin concentric sound apertures, and attached red and black insulated wires. Ideal for enquiries involving compact electronic enclosures, indicator kits, and panel alert hardware.",
    image: "/images/product-panel-buzzer.jpg",
    imageAlt:
      "Compact round black panel-mount electronic buzzer with dual mounting flanges and red/black wire leads",
    enquiryLabel: "Electronic Buzzers — Panel-Mount Buzzer",
    highlights: [
      "Integrated dual flange ears for secure screw mounting",
      "Compact circular enclosure with concentric sound grille",
      "Pre-wired red and black leads for quick connection",
    ],
    applications: [
      "Compact electronic enclosures and appliance panels",
      "Alarm boxes and audible indicator units",
      "OEM electronic component kits",
    ],
    specifications: [
      { label: "Operating Voltage", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Sound Output / Frequency", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Housing Diameter / Height", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Mounting Hole Pitch", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Tone Type", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
    ],
    featured: true,
  },
  {
    slug: "water-level-float-sensor-valve",
    sku: "GEM-WSA-02",
    name: "Water Level Float Sensor Assembly",
    categoryId: "water-saver-alarm",
    shortDescription:
      "Float-ball and brass-rod water-level sensor valve assembly with sealing washer and lead wire.",
    overview:
      "Designed to complement water-saving and tank-level alert installations, this float assembly pairs a translucent white spherical float ball on a threaded brass rod with a cream polymer valve housing, sealing washer, threaded mounting stem, and attached lead wire.",
    image: "/images/product-float-sensor.jpg",
    imageAlt:
      "Water-level float valve sensor assembly with white float ball, brass rod, cream valve body, red washer, and lead wire",
    enquiryLabel: "Water Saver Alarm — Float Sensor Assembly",
    highlights: [
      "Spherical float ball mounted on a threaded brass rod",
      "Polymer valve housing with sealing washer and locking nut",
      "Includes attached sensor lead wire",
    ],
    applications: [
      "Water storage tank level sensing installations",
      "Accessories for water saver alarm setups",
      "Domestic and utility tank monitoring",
    ],
    specifications: [
      { label: "Thread / Pipe Size", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Rod Length & Float Diameter", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Body & Rod Materials", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Lead Wire Length", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Compatibility", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
      { label: "Minimum Order Quantity", value: "Editable placeholder — confirm on enquiry", isPlaceholder: true },
    ],
    featured: false,
  },
];

export const extraEnquiryOptions = [
  "Other Electronic / Electrical Components",
  "Multiple Categories / Bulk Enquiry",
] as const;

export function getCategoryById(id: ProductCategoryId): ProductCategory | undefined {
  return productCategories.find((category) => category.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categoryId: ProductCategoryId): Product[] {
  return products.filter((product) => product.categoryId === categoryId);
}

export function getRelatedProducts(currentSlug: string, limit = 3): Product[] {
  const current = getProductBySlug(currentSlug);
  const sameCategory = current
    ? products.filter((p) => p.categoryId === current.categoryId && p.slug !== currentSlug)
    : [];
  const others = products.filter(
    (p) => p.slug !== currentSlug && !sameCategory.some((sc) => sc.slug === p.slug)
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getEnquiryDropdownOptions(): string[] {
  return [
    ...products.map((product) => product.enquiryLabel),
    ...extraEnquiryOptions,
  ];
}
