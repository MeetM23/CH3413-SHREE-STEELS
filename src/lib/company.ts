export interface ProductCategory {
  id: string;
  slug: string;
  name: string;
  shortTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  types: string[];
  applications: string[];
  specificationsLabel: string;
  specificationPlaceholder: string;
}

export const COMPANY = {
  name: "SHREE STEELS",
  displayName: "Shree Steels",
  tagline: "Steel Traders | Import & Export",
  heroLabel: "SHREE STEELS | STEEL TRADERS & IMPORT EXPORT",
  heroHeadline: "Your Trusted Partner in Steel Trading",
  heroSubheadline: "Delivering Strength. Connecting Industries.",
  heroDescription:
    "Delivering quality steel products, reliable sourcing and customized material solutions for industries across domestic and international markets.",
  contactPerson: "Mohanan S",
  locationShort: "Neelambur, Coimbatore, Tamil Nadu, India",
  address:
    "1/466-C, NKG Complex, GRD School East NH, Near Royal Care Hospital, Neelambur, Coimbatore - 641 062, Tamil Nadu, India.",
  phones: [
    { display: "+91 98652 81767", href: "tel:+919865281767", raw: "919865281767" },
    { display: "+91 80720 46887", href: "tel:+918072046887", raw: "918072046887" },
  ],
  whatsappUrl: "https://wa.me/919865281767",
  email: "shreesteelscbe62@gmail.com",
  emailHref: "mailto:shreesteelscbe62@gmail.com",
  experienceYears: "11 Years",
  experienceText: "11 Years of Industry Experience",
  certification: "ISO 9001:2015",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=NKG%20Complex,%20Near%20Royal%20Care%20Hospital,%20Neelambur,%20Coimbatore,%20Tamil%20Nadu%20641062&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=1%2F466-C%2C+NKG+Complex%2C+GRD+School+East+NH%2C+Near+Royal+Care+Hospital%2C+Neelambur%2C+Coimbatore+641062",
  siteUrl: "https://shreesteels.co.in",
  businessCategories: [
    "Steel Trading",
    "Steel Import",
    "Steel Export",
    "Industrial Steel Sourcing",
    "Customized Material Sourcing",
  ],
  vision:
    "To become a trusted and preferred steel trading partner in domestic and international markets through quality products, professional service and business excellence.",
  mission:
    "To provide quality steel products at competitive prices, understand customer requirements and deliver reliable solutions while maintaining strong relationships with customers and suppliers.",
} as const;

export const HIGHLIGHTS = [
  {
    value: "11 Years",
    label: "Industry Experience",
    detail: "Established steel trading expertise in Coimbatore",
  },
  {
    value: "ISO 9001:2015",
    label: "Quality Certified",
    detail: "Committed to consistent quality-focused processes",
  },
  {
    value: "3 Core Lines",
    label: "Wide Product Range",
    detail: "Steel Plates, Steel Coils & Steel Round Bars",
  },
  {
    value: "Import & Export",
    label: "Domestic & International",
    detail: "Reliable sourcing and trading across markets",
  },
] as const;

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "steel-plates",
    slug: "steel-plates",
    name: "Steel Plates",
    shortTitle: "STEEL PLATES",
    description:
      "Steel plates available in different grades, specifications, thicknesses and sizes for industrial applications.",
    image: "/images/steel-plates.jpg",
    imageAlt:
      "Stacked industrial mild steel, alloy steel, and chequered steel plates in warehouse",
    types: [
      "Mild Steel Plates",
      "High Tensile Steel Plates",
      "Wear Resistant Steel Plates",
      "Abrasion Resistant Steel Plates",
      "Alloy Steel Plates",
      "Boiler Quality Plates",
      "Chequered Steel Plates",
      "Carbon Steel Plates",
    ],
    applications: [
      "Structural fabrication and heavy engineering",
      "Boilers, pressure vessels, and thermal equipment",
      "Industrial flooring, walkways, and platforms (Chequered Plates)",
      "Mining, earthmoving, and high-wear machinery components",
    ],
    specificationsLabel: "Required Thickness & Dimensions",
    specificationPlaceholder: "e.g., 10mm x 1500mm x 6000mm",
  },
  {
    id: "steel-coils",
    slug: "steel-coils",
    name: "Steel Coils",
    shortTitle: "STEEL COILS",
    description:
      "Quality steel coils for industrial, engineering and manufacturing requirements.",
    image: "/images/steel-coils.jpg",
    imageAlt:
      "Hot rolled and cold rolled industrial steel coils stored in a steel distribution warehouse",
    types: ["Hot Rolled (HR) Coils", "Cold Rolled (CR) Coils"],
    applications: [
      "Sheet metal forming, stamping, and press components",
      "Precision engineering and industrial fabrication",
      "Tube, pipe, and structural section manufacturing",
      "General manufacturing and equipment enclosures",
    ],
    specificationsLabel: "Required Thickness & Coil Width",
    specificationPlaceholder: "e.g., 2.0mm thickness, 1250mm width",
  },
  {
    id: "steel-round-bars",
    slug: "steel-round-bars",
    name: "Steel Round Bars",
    shortTitle: "STEEL ROUND BARS",
    description:
      "Steel round bars suitable for a range of industrial and engineering applications.",
    image: "/images/steel-round-bars.jpg",
    imageAlt:
      "Bundled alloy steel and carbon steel round bars in an industrial steel stockyard",
    types: [
      "Alloy Steel Round Bars",
      "Carbon Steel Round Bars",
      "Special Steel Round Bars",
    ],
    applications: [
      "Machined shafts, axles, gears, and fasteners",
      "Forging and precision engineering components",
      "Industrial machinery and heavy equipment parts",
      "General engineering and fabrication applications",
    ],
    specificationsLabel: "Required Diameter & Length",
    specificationPlaceholder: "e.g., 50mm diameter, standard 6m length",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "11 Years of Industry Experience",
    description:
      "Over a decade of hands-on experience in industrial steel trading, sourcing, and customer service.",
    iconName: "Award",
  },
  {
    title: "Wide Range of Steel Products",
    description:
      "Comprehensive availability across Steel Plates, Steel Coils, and Steel Round Bars in multiple grades.",
    iconName: "Layers",
  },
  {
    title: "Special & Industrial Grade Materials",
    description:
      "Sourcing of high tensile, wear resistant, abrasion resistant, boiler quality, and alloy steel grades.",
    iconName: "ShieldCheck",
  },
  {
    title: "Import & Export Capabilities",
    description:
      "Active participation in domestic and international steel trading and material procurement.",
    iconName: "Globe",
  },
  {
    title: "Quality-Focused Approach",
    description:
      "ISO 9001:2015 certified commitment to dependable material quality and specification alignment.",
    iconName: "CheckCircle2",
  },
  {
    title: "Competitive Commercial Solutions",
    description:
      "Transparent, competitive pricing structured to support industrial buyers and project budgets.",
    iconName: "TrendingUp",
  },
  {
    title: "Reliable Customer Support",
    description:
      "Responsive communication and dedicated assistance from initial enquiry through order fulfillment.",
    iconName: "Headphones",
  },
  {
    title: "Long-Term Business Relationships",
    description:
      "Focused on building enduring partnerships with customers and suppliers across industries.",
    iconName: "Handshake",
  },
] as const;

export const BUSINESS_ACTIVITIES = [
  {
    title: "Domestic Steel Trading & Distribution",
    description:
      "Supplying industrial steel products from Neelambur, Coimbatore to manufacturing, fabrication, and engineering businesses.",
  },
  {
    title: "Steel Import and Export",
    description:
      "Engaged in importing and exporting quality steel products to connect buyers with dependable material solutions.",
  },
  {
    title: "Industrial Steel Material Sourcing",
    description:
      "Structured procurement across trusted supplier networks to match exact project and production demands.",
  },
  {
    title: "Supply of Different Grades and Specifications",
    description:
      "Providing mild steel, carbon steel, alloy steel, boiler quality, and wear-resistant grades across varied dimensions.",
  },
  {
    title: "Customized Material Sourcing",
    description:
      "Tailored sourcing support for specialized grades, non-standard thicknesses, and specific industrial requirements.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Import & Export", href: "/import-export" },
  { label: "Contact Us", href: "/contact" },
] as const;
