export const navigation = [
  { label: "Products", href: "#products" },
  { label: "Applications", href: "#applications" },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Resources", href: "#resources" },
  { label: "Contact", href: "#contact" },
];

export const marqueeItems = [
  "Lux Panel",
  "PVC-Based Panels",
  "PET Laminated MDF",
  "HPL Countertops",
  "PSD Wall Panels",
  "Cabinetry",
  "Bathroom Furniture",
  "Commercial Joinery",
];

export type ProductSpotlight = {
  id: string;
  index: string;
  name: string;
  technicalName: string;
  statement: string;
  benefits: string[];
  image: string;
  imageAlt: string;
};

export const productSpotlights: ProductSpotlight[] = [
  {
    id: "lux-panel",
    index: "01",
    name: "Lux Panel",
    technicalName: "Film-Laminated 3-Layer PVC Foam Panel",
    statement:
      "Premium decorative panels for cabinetry, bathroom furniture and commercial joinery.",
    benefits: [
      "Moisture-Resistant Structure",
      "High-Density Core",
      "CNC Workable",
      "Decorative Film Finish",
    ],
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Lux Panel used in bathroom furniture, placeholder photography",
  },
  {
    id: "pvc-panels",
    index: "02",
    name: "PVC-Based Panels",
    technicalName: "PVC Celuka & Co-Extruded Foam Board",
    statement: "Practical board solutions for humid interiors and fabrication.",
    benefits: [
      "Moisture-Resistant",
      "Reduced Swelling Risk",
      "Easy Fabrication",
      "Lightweight Handling",
    ],
    image:
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "PVC-based panel board, placeholder photography",
  },
  {
    id: "pet-mdf",
    index: "03",
    name: "PET Laminated MDF",
    technicalName: "High-Gloss Decorative MDF Board",
    statement: "Reflective decorative surfaces for modern furniture fronts.",
    benefits: [
      "High-Gloss Finish",
      "Wide Colour Range",
      "Cabinet & Wardrobe Use",
      "Easy-Clean Surface",
    ],
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "PET laminated MDF board gloss finish, placeholder photography",
  },
  {
    id: "hpl-countertops",
    index: "04",
    name: "HPL Countertops",
    technicalName: "MDF-Based Countertop with HPL Surface",
    statement: "ANG's trusted countertop range for kitchens and commercial interiors.",
    benefits: [
      "Trusted ANG Product",
      "Wide Decorative Range",
      "Durable Surface",
      "Manufacturing Experience",
    ],
    image:
      "https://images.unsplash.com/photo-1556909212-d5b604d0c90d?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "HPL countertop surface, placeholder photography",
  },
  {
    id: "psd-wall-panels",
    index: "05",
    name: "PSD Wall Panels",
    technicalName: "PVC Marble-Effect Decorative Wall Panel",
    statement: "Stone-inspired wall panels with Bookmatch designs and efficient installation.",
    benefits: [
      "Bookmatch Designs",
      "Stone-Like Appearance",
      "Lightweight Format",
      "Fast Installation",
    ],
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "PSD marble-effect wall panel, placeholder photography",
  },
];

export type ApplicationLink = {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
};

export const applicationLinks: ApplicationLink[] = [
  {
    id: "bathroom",
    name: "Bathroom Furniture",
    description: "Vanity units and wet-area cabinetry.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Bathroom furniture application, placeholder photography",
  },
  {
    id: "kitchen",
    name: "Kitchen Cabinetry",
    description: "Doors, carcasses and worksurfaces.",
    image:
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Kitchen cabinetry application, placeholder photography",
  },
  {
    id: "wardrobes",
    name: "Wardrobes & Fronts",
    description: "Furniture fronts and wardrobe doors.",
    image:
      "https://images.unsplash.com/photo-1616627561950-9f746e330187?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Wardrobe application, placeholder photography",
  },
  {
    id: "commercial-joinery",
    name: "Commercial Joinery",
    description: "Fabrication-led joinery projects.",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Commercial joinery application, placeholder photography",
  },
  {
    id: "retail",
    name: "Retail & Shopfitting",
    description: "Fixtures, counters and interior fit-out.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Retail shopfitting application, placeholder photography",
  },
  {
    id: "wall-cladding",
    name: "Wall & Ceiling",
    description: "Feature walls and ceiling cladding.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Wall cladding application, placeholder photography",
  },
];

export const manufacturingStages = [
  { id: "prep", number: "01", title: "Material Preparation" },
  { id: "extrusion", number: "02", title: "Extrusion" },
  { id: "co-extrusion", number: "03", title: "Co-Extrusion" },
  { id: "lamination", number: "04", title: "Lamination" },
  { id: "cutting", number: "05", title: "Cutting & Trimming" },
  { id: "protection", number: "06", title: "Surface Protection" },
  { id: "inspection", number: "07", title: "Quality Inspection" },
  { id: "packing", number: "08", title: "Export Packing" },
];

export const swatches = [
  {
    id: "s1",
    name: "Warm Oak",
    image:
      "https://images.unsplash.com/photo-1509648937014-38b7b2653a3a?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "s2",
    name: "Marble White",
    image:
      "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "s3",
    name: "Charcoal Stone",
    image:
      "https://images.unsplash.com/photo-1618221118493-9cfa1a38c0d1?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "s4",
    name: "Sand Grain",
    image:
      "https://images.unsplash.com/photo-1595514535715-2f7362a1b1a6?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "s5",
    name: "Gloss Ivory",
    image:
      "https://images.unsplash.com/photo-1615874959474-d609969a20ed?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: "s6",
    name: "Slate Grey",
    image:
      "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=800&auto=format&fit=crop",
  },
];

export const resources = [
  {
    id: "technical-data",
    title: "Technical Data Sheets",
    description: "Product specifications, thickness options and processing guidance.",
    cta: "Request Technical Data",
  },
  {
    id: "colour-collections",
    title: "Colour Collections",
    description: "Explore available finishes, surface categories and decorative options.",
    cta: "View Colour Collections",
  },
  {
    id: "sample-requests",
    title: "Sample Requests",
    description: "Discuss samples for trade, fabrication and project evaluation.",
    cta: "Request Samples",
  },
];
