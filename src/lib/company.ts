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
  grades?: SteelGrade[];
}

export interface SteelGrade {
  name: string;
  standard: string;
  description: string;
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
  // exact premises location supplied by the client

  mapEmbedUrl:
    "https://maps.google.com/maps?q=11.064000,77.094306&z=17&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=11.064000%2C77.094306",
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
    grades: [
      {
        name: "IS 2062 E350A",
        standard: "IS 2062",
        description:
          "Higher strength Indian structural grade, 350 MPa minimum yield, for general structural and fabrication use.",
      },
      {
        name: "IS 2062 E350BR",
        standard: "IS 2062",
        description:
          "E350 strength with good weldability, suited to general structural applications and welded construction.",
      },
      {
        name: "IS 2062 E350C",
        standard: "IS 2062",
        description:
          "E350 grade in the C quality, a common choice for structural work where tougher material is preferred.",
      },
      {
        name: "IS 2062 E350",
        standard: "IS 2062",
        description:
          "350 MPa minimum yield plate, commonly used in general structural applications across India.",
      },
      {
        name: "EN 10025 S355JR",
        standard: "EN 10025-2",
        description:
          "European structural steel with high strength and excellent weldability, impact tested at +20°C.",
      },
      {
        name: "S355J0+N",
        standard: "EN 10025-2",
        description:
          "S355 series plate supplied normalized, impact tested at 0°C, for demanding structural applications.",
      },
      {
        name: "S355J2+N",
        standard: "EN 10025-2",
        description:
          "High tensile structural plate supplied normalized, impact tested at -20°C, for heavy structural use.",
      },
      {
        name: "SA 572 Gr 50",
        standard: "ASTM A572",
        description:
          "High strength low alloy plate to ASTM A572 Grade 50, used in construction and heavy engineering.",
      },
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

export interface PlateType {
  name: string;
  image: string;
  summary: string;
  details: string;
  uses: string[];
}

export const PLATE_TYPES: PlateType[] = [
  {
    name: "Mild Steel Plates",
    image: "/images/plates/mild-steel-photo.webp",
    summary: "Low carbon steel plates that are easy to cut, bend and weld for everyday fabrication.",
    details: "Mild steel plate is low carbon steel valued for its good weldability and formability. It is the usual choice where the job calls for dependable strength and easy workshop processing.",
    uses: [
      "General fabrication and structural work",
      "Base plates, brackets and frames",
      "Tanks, bins and machine guards"
    ]
  },
  {
    name: "High Tensile Steel Plates",
    image: "/images/plates/high-tensile-photo.webp",
    summary: "Higher strength plates for structures that carry heavy loads without extra weight.",
    details: "High tensile plates offer a higher yield strength than mild steel, so a lighter section can carry the same load. Grades such as E350, S355 and SA 572 Gr 50 are listed below.",
    uses: [
      "Bridges, buildings and industrial sheds",
      "Cranes and material handling equipment",
      "Heavy vehicle and trailer chassis"
    ]
  },
  {
    name: "Wear Resistant Steel Plates",
    image: "/images/plates/wear-resistant-photo.webp",
    summary: "Hard surfaced plates that last longer where material constantly slides or strikes.",
    details: "Wear resistant plates are made harder than structural steel to slow down surface loss in demanding service, which helps reduce downtime and replacement.",
    uses: [
      "Chutes, hoppers and liners",
      "Crushing and screening plants",
      "Bulk material handling in cement and mining"
    ]
  },
  {
    name: "Abrasion Resistant Steel Plates",
    image: "/images/plates/abrasion-resistant-photo.webp",
    summary: "Plates chosen to withstand scraping and impact from abrasive materials.",
    details: "Abrasion resistant plates are selected by hardness to suit the material and impact they will face. Share your application and we will help match the specification.",
    uses: [
      "Dumper bodies and excavator buckets",
      "Liner plates for industrial equipment",
      "Quarry and earthmoving machinery"
    ]
  },
  {
    name: "Alloy Steel Plates",
    image: "/images/plates/alloy-steel-photo.webp",
    summary: "Plates with added alloying elements for improved strength, toughness or heat resistance.",
    details: "Alloy steel plates contain elements such as chromium, molybdenum or nickel to improve mechanical properties for particular service conditions.",
    uses: [
      "Heavy engineering components",
      "High temperature and high stress service",
      "Power and process equipment"
    ]
  },
  {
    name: "Boiler Quality Plates",
    image: "/images/plates/boiler-quality-photo.webp",
    summary: "Plates for boilers and pressure vessels that work under heat and pressure.",
    details: "Boiler quality plates are produced for pressure service, where consistent properties at working temperature matter. Tell us the grade and test certificates you need.",
    uses: [
      "Boiler shells and drums",
      "Pressure vessels and receivers",
      "Heat exchangers and thermal equipment"
    ]
  },
  {
    name: "Chequered Steel Plates",
    image: "/images/plates/chequered-photo.webp",
    summary: "Raised pattern plates that give a firm, anti slip surface underfoot.",
    details: "Chequered plates carry a raised pattern rolled into one face to improve grip, while remaining easy to cut and weld into place.",
    uses: [
      "Industrial flooring and walkways",
      "Stair treads and platforms",
      "Vehicle floors and ramps"
    ]
  },
  {
    name: "Carbon Steel Plates",
    image: "/images/plates/carbon-steel-photo.webp",
    summary: "Strong, economical plates for engineering parts and general industry.",
    details: "Carbon steel plates get their strength mainly from carbon content. Different carbon levels suit different balances of hardness, machinability and weldability.",
    uses: [
      "Machined and profile cut components",
      "Flanges, gears and tooling bases",
      "General engineering work"
    ]
  }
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

export interface Service {
  id: string;
  slug: string;
  name: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  iconName: "Scissors" | "Truck" | "AudioWaveform" | "ClipboardList" | "FlaskConical";
  offerings: string[];
}

export const SERVICES: Service[] = [
  {
    id: "value-added-services",
    slug: "value-added-services",
    name: "Value Added Services",
    summary:
      "Material prepared closer to your drawing, so it reaches your shop floor ready to use.",
    description:
      "Beyond supplying standard stock, we help buyers receive steel in a form that suits their production. Processing is coordinated with experienced partner facilities, so you get the right size and finish with less handling and wastage at your end.",
    image: "/images/services/value-added-services.webp",
    imageAlt: "CNC plasma cutting thick steel plates in a steel service center",
    iconName: "Scissors",
    offerings: [
      "Plate cutting to required sizes and shapes",
      "Coil slitting and cut-to-length processing",
      "Round bar cutting to specified lengths",
      "Edge preparation and surface finishing on request",
      "Bundling and protective packing for safe handling",
    ],
  },
  {
    id: "logistical-support",
    slug: "logistical-support",
    name: "Logistical Support",
    summary:
      "Dependable movement of heavy steel from source or stock to your site.",
    description:
      "Steel is heavy, bulky and unforgiving of poor handling. We coordinate transport, loading and dispatch so material arrives on schedule and in good condition, whether it is moving across Tamil Nadu, across India, or through a port for export.",
    image: "/images/services/logistical-support.webp",
    imageAlt: "Overhead bridge crane loading strapped steel plates and coils onto a flatbed truck",
    iconName: "Truck",
    offerings: [
      "Road transport arrangement for full and part loads",
      "Safe loading, lashing and dispatch coordination",
      "Delivery scheduling aligned to your project timelines",
      "Port and shipment coordination for import and export orders",
      "Dispatch documentation and status updates",
    ],
  },
  {
    id: "ultrasonic-services",
    slug: "ultrasonic-services",
    name: "Ultrasonic Services",
    summary:
      "Ultrasonic testing to confirm the internal soundness of steel plates and bars.",
    description:
      "For critical applications such as pressure parts, heavy fabrication and wear components, surface inspection is not enough. We arrange ultrasonic testing through qualified inspection partners to detect internal defects such as laminations and inclusions before material goes into service.",
    image: "/images/services/ultrasonic-services.webp",
    imageAlt: "Ultrasonic transducer probe testing a thick steel plate with digital flaw detector",
    iconName: "AudioWaveform",
    offerings: [
      "Ultrasonic testing of steel plates and round bars",
      "Detection of laminations, voids and internal discontinuities",
      "Testing against the standard or acceptance class you specify",
      "Inspection reports supplied with the material",
      "Coordination with customer or third-party inspectors",
    ],
  },
  {
    id: "indenting-services",
    slug: "indenting-services",
    name: "Indenting Services",
    summary:
      "We source specified steel on your behalf from mills and suppliers, against your indent.",
    description:
      "When the grade, size or quantity you need is not available from stock, we procure it for you. You share the indent, and we handle supplier identification, price negotiation, order placement and follow-up through to delivery, from domestic mills and international sources.",
    image: "/images/services/indenting-services.webp",
    imageAlt: "Organized rows of steel coils and strapped steel plate stacks in a mill warehouse",
    iconName: "ClipboardList",
    offerings: [
      "Procurement of specific grades, sizes and quantities on indent",
      "Sourcing from domestic mills and international suppliers",
      "Comparative quotations and commercial negotiation",
      "Order tracking from placement to delivery",
      "Support for special, non-standard and project-specific requirements",
    ],
  },
  {
    id: "lab-testing",
    slug: "lab-testing",
    name: "Lab Testing",
    summary:
      "Chemical and mechanical testing to verify that material meets your specification.",
    description:
      "Specification compliance should be verified, not assumed. We help buyers confirm that steel matches the required grade by arranging laboratory testing through approved testing laboratories, with clear reports to support your quality records.",
    image: "/images/services/lab-testing.webp",
    imageAlt: "Universal tensile testing machine evaluating a machined steel specimen in a metallurgical lab",
    iconName: "FlaskConical",
    offerings: [
      "Chemical composition analysis",
      "Mechanical testing including tensile, yield and elongation",
      "Impact and hardness testing as required",
      "Verification of mill test certificates against actual material",
      "Test reports for your quality and audit documentation",
    ],
  },
];

export const SERVICE_PROCESS = [
  {
    step: "01",
    title: "Share Your Requirement",
    description: "Send us the grade, size, quantity and any testing or processing needed.",
  },
  {
    step: "02",
    title: "Sourcing & Quotation",
    description: "We source suitable material and return a clear commercial offer.",
  },
  {
    step: "03",
    title: "Processing & Testing",
    description: "Cutting, inspection and lab tests are arranged as you specify.",
  },
  {
    step: "04",
    title: "Dispatch & Delivery",
    description: "Material is packed, dispatched and tracked until it reaches you.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Import & Export", href: "/import-export" },
  { label: "Contact Us", href: "/contact" },
] as const;
