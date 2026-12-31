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
  /** every grade offered across the category's types */
  grades?: string[];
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
  whatsappUrl: "https://wa.me/918072046887",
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
    value: "4 Core Lines",
    label: "Wide Product Range",
    detail: "Plates, Coils, Round Bars & Structural Steel",
  },
  {
    value: "Import & Export",
    label: "Domestic & International",
    detail: "Reliable sourcing and trading across markets",
  },
] as const;

const CATEGORIES: ProductCategory[] = [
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
    types: [
      "Hot Rolled (HR) Coils",
      "Cold Rolled (CR) Coils",
      "HRPO (Pickled & Oiled) Coils",
      "GI / GP Coils",
    ],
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
      "Bearing Steel Round Bars",
      "Case-Hardening Steel Round Bars",
      "Forging Grade Round Bars",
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
  {
    id: "structural-steel",
    slug: "structural-steel",
    name: "Structural Steel",
    shortTitle: "STRUCTURAL STEEL",
    description:
      "Hot rolled structural steel sections including angles, channels and beams.",
    image: "/images/structural/beams-photo.webp",
    imageAlt: "Structural steel beams, channels and angles",
    types: ["MS Angles", "MS Channels", "MS Beams"],
    applications: [
      "Building and bridge construction",
      "Industrial structures and sheds",
      "Transmission towers and frames",
      "General fabrication and engineering",
    ],
    specificationsLabel: "Required Section Size & Length",
    specificationPlaceholder: "e.g., ISMB 200, 12m length",
  },
];

export interface GradeGroup {
  standard: string;
  items: string[];
}

export interface PlateType {
  grades?: GradeGroup[];
  name: string;
  image: string;
  summary: string;
  details: string;
  uses: string[];
}

export const COIL_TYPES: PlateType[] = [
  {
    name: "Hot Rolled (HR) Coils",
    grades: [{"standard":"IS 2062","items":["E250A","E250BR","E250B0","E250C"]},{"standard":"IS 2062","items":["E350A","E350BR","E350B0","E350C"]},{"standard":"IS 2062","items":["E410BR","E450BR"]},{"standard":"ASTM","items":["A36"]}],
    image: "/images/coils/hr-coils-photo.webp",
    summary:
      "Hot rolled steel coils for structural fabrication, pipe manufacturing and general engineering.",
    details:
      "Hot Rolled (HR) Coils are rolled at high temperatures for strong formability and weldability. They are widely used as feedstock for slitting, cut-to-length sheets, tubes and structural sections.",
    uses: [
      "Pipe, tube and hollow section manufacturing",
      "Structural fabrication and base frames",
      "Cut-to-length sheets and heavy pressings",
    ],
  },
  {
    name: "Cold Rolled (CR) Coils",
    grades: [{"standard":"ASTM A1008","items":["CS","DS","DDS","EDDS"]}],
    image: "/images/coils/cr-coils-photo.webp",
    summary:
      "Precision cold rolled coils with smooth surface finish and tight thickness tolerances.",
    details:
      "Cold Rolled (CR) Coils undergo additional rolling at room temperature to achieve tighter dimensional control, higher surface smoothness and consistent formability for precision forming.",
    uses: [
      "Sheet metal stamping and press components",
      "Electrical panels, cabinets and enclosures",
      "Precision engineering and automotive parts",
    ],
  },
  {
    name: "HRPO (Pickled & Oiled) Coils",
    grades: [{"standard":"IS 1079","items":["HR0","HR1","HR2","HR3","HR4","HR5"]},{"standard":"IS 5986","items":["355","420"]}],
    image: "/images/coils/hrpo-coils-photo.webp",
    summary:
      "Scale-free pickled and oiled hot rolled coils ready for clean forming, laser cutting and painting.",
    details:
      "HRPO Coils are acid-pickled to remove hot-rolled mill scale and lightly oiled to prevent surface rusting. They offer a clean surface for laser cutting, bending and direct coating.",
    uses: [
      "Laser-cut brackets and precision formed parts",
      "Welded assemblies and machinery housings",
      "Applications requiring clean, scale-free surfaces",
    ],
  },
  {
    name: "GI / GP Coils",
    grades: [{"standard":"IS 277","items":["Z70/80","Z120","Z180","Z275"]}],
    image: "/images/coils/gi-coils-photo.webp",
    summary:
      "Galvanized (GI / GP) zinc-coated steel coils offering dependable corrosion protection.",
    details:
      "GI / GP Coils feature a protective zinc coating that shields the base steel from moisture and atmospheric corrosion, making them ideal for long-life fabrication and ducting.",
    uses: [
      "HVAC ducting, cladding and roofing profiles",
      "Cable trays, racking and industrial enclosures",
      "General fabrication requiring corrosion resistance",
    ],
  },
];

export const ROUND_BAR_TYPES: PlateType[] = [
  {
    name: "Alloy Steel Round Bars",
    grades: [{"standard":"Alloy steel","items":["AISI 4140","EN19 / 709M40"]}],
    image: "/images/bars/alloy-round-bars-photo.webp",
    summary:
      "High-strength alloy steel bars engineered for demanding mechanical, shaft and gear applications.",
    details:
      "Alloy Steel Round Bars are alloyed with elements such as chromium, molybdenum or nickel to improve hardenability, toughness and wear resistance under heavy mechanical loads.",
    uses: [
      "Machined shafts, axles and spindles",
      "Gears, pinions and power transmission parts",
      "High-tensile fasteners and forged components",
    ],
  },
  {
    name: "Carbon Steel Round Bars",
    grades: [{"standard":"Carbon steel","items":["C45","C55","EN8","EN9","S355J2"]}],
    image: "/images/bars/carbon-round-bars-photo.webp",
    summary:
      "Versatile carbon steel round bars for machining, forging and general engineering work.",
    details:
      "Carbon Steel Round Bars provide a reliable balance of strength, machinability and cost-effectiveness across low, medium and high carbon grades for industrial manufacturing.",
    uses: [
      "General engineering shafts and pins",
      "Forged industrial parts and flanges",
      "Structural tie rods and machined bushings",
    ],
  },
  {
    name: "Special Steel Round Bars",
    image: "/images/bars/special-round-bars-photo.webp",
    summary:
      "Precision and special grade round bars sourced for critical tolerances and heat-treated service.",
    details:
      "Special Steel Round Bars cover application-specific grades including bright, peeled and heat-treated bars suited to tight-tolerance CNC machining and high-stress industrial parts.",
    uses: [
      "CNC-turned precision engineering components",
      "Hydraulic piston rods and heavy equipment pins",
      "Tooling, die and high-wear mechanical parts",
    ],
  },
  {
    name: "Bearing Steel Round Bars",
    image: "/images/bars/bearing-round-bars.webp",
    summary: "High carbon chromium bars for bearings and other parts that must resist rolling wear.",
    details: "Bearing steel is a high carbon chromium steel that can be hardened to resist wear and rolling contact fatigue.",
    uses: [
      "Bearing rings, rollers and balls",
      "Wear parts and precision pins",
      "Guide and spindle components"
    ],
    grades: [
      {
        standard: "Bearing steel",
        items: [
          "52100 / 100Cr6"
        ]
      }
    ]
  },
  {
    name: "Case-Hardening Steel Round Bars",
    image: "/images/bars/case-hardening-round-bars.webp",
    summary: "Bars that can be given a hard surface while keeping a tough core.",
    details: "Case-hardening steels are low carbon alloy steels, carburised after machining to combine surface hardness with core toughness.",
    uses: [
      "Gears and pinions",
      "Camshafts and pins",
      "Transmission components"
    ],
    grades: [
      {
        standard: "Case-hardening steel",
        items: [
          "20MnCr5",
          "16MnCr5",
          "EN353"
        ]
      }
    ]
  },
  {
    name: "Forging Grade Round Bars",
    image: "/images/bars/forging-round-bars.webp",
    summary: "Carbon steel for forged flanges, fittings and pressure components.",
    details: "Forging and pressure component grade bars are supplied for parts that are forged and machined for piping and pressure service.",
    uses: [
      "Flanges and fittings",
      "Valve bodies and parts",
      "Forged pressure components"
    ],
    grades: [
      {
        standard: "ASTM",
        items: [
          "A105"
        ]
      }
    ]
  },
];

export const PLATE_TYPES: PlateType[] = [
  {
    name: "Mild Steel Plates",
    grades: [{"standard":"IS 2062","items":["E250A","E250BR","E250B0","E250C"]},{"standard":"ASTM","items":["A36"]}],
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
    grades: [{"standard":"EN 10025-2","items":["S355JR","S355J0","S355J2+N"]},{"standard":"EN 10025-3","items":["S355NL"]},{"standard":"IS 2062","items":["E350A","E350BR","E350B0","E350C"]},{"standard":"ASTM","items":["A572 Grade 50"]}],
    image: "/images/plates/high-tensile-photo.webp",
    summary: "Higher strength plates for structures that carry heavy loads without extra weight.",
    details: "High tensile plates offer a higher yield strength than mild steel, so a lighter section can carry the same load. See the available standards and grades below.",
    uses: [
      "Bridges, buildings and industrial sheds",
      "Cranes and material handling equipment",
      "Heavy vehicle and trailer chassis"
    ]
  },
  {
    name: "Wear Resistant Steel Plates",
    grades: [{"standard":"QUARD","items":["400","500","550"]},{"standard":"JFE EVERHARD","items":["C400","C450","C500"]},{"standard":"ROCKSTAR","items":["400","500"]},{"standard":"ROCKHARD","items":["400","500"]},{"standard":"PERDUR","items":["400","500"]}],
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
    grades: [{"standard":"AR","items":["400","450","500","600"]},{"standard":"JFE EH","items":["C400","C450","C500"]}],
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
    grades: [{"standard":"ASTM A387","items":["Gr 11 Class 1 / 2","Gr 12 Class 1 / 2","Gr 22 Class 1 / 2"]},{"standard":"EN 10028-2","items":["16Mo3"]}],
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
    grades: [{"standard":"SA 516","items":["Gr 60","Gr 70","Gr 60/70 Dual"]},{"standard":"HIC / NACE","items":["SA 516 Gr 60","SA 516 Gr 70"]},{"standard":"IS 2041","items":["R220","R260"]},{"standard":"IS 2002","items":["As per specification"]},{"standard":"SA 537","items":["Class 1"]}],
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
    grades: [{"standard":"IS","items":["3502"]}],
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
    grades: [{"standard":"Carbon steel","items":["C45","SAE 1050"]}],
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

export const STRUCTURAL_TYPES: PlateType[] = [
  {
    name: "MS Angles",
    image: "/images/structural/angles.webp",
    summary: "L shaped sections for frames, towers, bracing and general fabrication.",
    details: "MS angles are hot rolled L shaped structural sections used widely in building and bridge construction.",
    uses: [
      "Transmission towers and bracing",
      "Frames and supports",
      "General fabrication"
    ],
    grades: [
      {
        standard: "IS 2062",
        items: [
          "E250",
          "E350"
        ]
      }
    ]
  },
  {
    name: "MS Channels",
    image: "/images/structural/channels.webp",
    summary: "U shaped sections for industrial structures, purlins and frames.",
    details: "MS channels are hot rolled U shaped sections used in industrial structures, buildings and bridges.",
    uses: [
      "Industrial sheds and buildings",
      "Vehicle and machine frames",
      "Bridges and platforms"
    ],
    grades: [
      {
        standard: "IS 2062",
        items: [
          "E250",
          "E350"
        ]
      }
    ]
  },
  {
    name: "MS Beams",
    image: "/images/structural/beams-photo.webp",
    summary: "Sections designed to carry vertical loads and resist bending.",
    details: "MS beams are structural sections that efficiently withstand vertical loads and bending forces.",
    uses: [
      "Building columns and floors",
      "Crane girders and gantries",
      "Infrastructure projects"
    ],
    grades: [
      {
        standard: "IS 2062",
        items: [
          "E250",
          "E350"
        ]
      }
    ]
  }
];

export const TYPES_BY_CATEGORY: Record<string, PlateType[]> = {
  "steel-plates": PLATE_TYPES,
  "steel-coils": COIL_TYPES,
  "steel-round-bars": ROUND_BAR_TYPES,
  "structural-steel": STRUCTURAL_TYPES,
};

export const PRODUCT_CATEGORIES: ProductCategory[] = CATEGORIES.map((category) => ({
  ...category,
  grades: [
    ...new Set(
      TYPES_BY_CATEGORY[category.id].flatMap((type) =>
        (type.grades ?? []).flatMap((group) => group.items.map((item) => `${group.standard} ${item}`))
      )
    ),
  ],
}));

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
  iconName: "Scissors" | "Truck" | "AudioWaveform" | "ClipboardList" | "FlaskConical" | "PackageCheck";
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
      "Laser cutting, gas cutting, profile cutting, trolley cutting and rod cutting",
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
  {
    id: "packaging-support",
    slug: "packaging-support",
    name: "Packaging Support",
    summary:
      "Wooden pallet packing available for safe handling and transport.",
    description:
      "Steel plates, coils and bars are bundled and strapped onto wooden pallets before dispatch, so material stays protected and easy to handle through loading, transit and unloading at your site.",
    image: "/images/services/pallet-packing-warehouse.webp",
    imageAlt: "Steel plate bundles strapped and wrapped on wooden pallets in a warehouse",
    iconName: "PackageCheck",
    offerings: [
      "Wooden pallet packing for plates, coils and round bars",
      "Bundling and strapping for stable, secure loads",
      "Protective wrapping against moisture and handling damage",
      "Pallet sizing suited to your shipment and transport mode",
      "Available on request alongside standard dispatch",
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
