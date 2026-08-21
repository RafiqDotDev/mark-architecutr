export interface Project {
  id: string;
  code: string;
  title: string;
  category: "Residential" | "Cultural" | "Commercial" | "Workspace" | "Interior";
  location: string;
  year: string;
  area: string;
  image: string;
  gallery: string[];
  aspectRatio: "4/3" | "3/4" | "square" | "16/9";
  summary: string;
  narrative: string;
  specs: {
    client?: string;
    structuralSystem: string;
    primaryMaterials: string[];
    siteArea: string;
    builtUpArea: string;
    leadArchitect: string;
    status: string;
  };
}

export const FEATURED_PROJECT: Project = {
  id: "f11-courtyard-house",
  code: "MA-ISB-08",
  title: "Sector F-11 Monolithic House",
  category: "Residential",
  location: "Sector F-11, Islamabad",
  year: "2023",
  area: "9,200 sq.ft (1.5 Kanal)",
  image: "/images/f11-monolithic-house.jpg",
  gallery: [
    "/images/f11-monolithic-house.jpg",
    "/images/hero.jpg",
    "/images/margalla-ridge-villa.jpg",
    "/images/f11-studio-headquarters.jpg"
  ],
  aspectRatio: "16/9",
  summary: "A contemporary residential masterwork in Sector F-11, Islamabad designed around a central water courtyard with cantilevered post-tensioned concrete slabs and floor-to-ceiling thermal glazing.",
  narrative: "Commissioned for an art-collector family in Sector F-11, Islamabad, this residence harmonizes architectural transparency with advanced structural engineering. The layout is choreographed around a central courtyard featuring reflecting water bodies, indigenous weeping willows, and board-marked monolithic concrete shear walls that provide seismic resilience and natural climate control.",
  specs: {
    client: "Private Residence",
    structuralSystem: "Reinforced Monolithic Concrete & Post-Tensioned Cantilever Slabs",
    primaryMaterials: ["Board-formed Concrete", "Teak Joinery", "Honed Travertine", "Thermally Broken Steel Frames"],
    siteArea: "1.5 Kanal (750 sq. yards)",
    builtUpArea: "9,200 sq.ft",
    leadArchitect: "Mark Associates (Architectural & Structural Team)",
    status: "Completed (2023)",
  },
};

export const PROJECTS: Project[] = [
  {
    id: "margalla-ridge-villa",
    code: "MA-ISB-04",
    title: "Margalla Ridge Villa",
    category: "Residential",
    location: "Sector E-7 / Margalla Foothills, Islamabad",
    year: "2023",
    area: "11,500 sq.ft (2 Kanal)",
    image: "/images/margalla-ridge-villa.jpg",
    gallery: [
      "/images/margalla-ridge-villa.jpg",
      "/images/hero.jpg"
    ],
    aspectRatio: "4/3",
    summary: "Stepped hillside residence capturing sweeping views of the Margalla National Park with warm dusk illumination.",
    narrative: "Embedded into the undulating topography of the Margalla foothills in Islamabad, this 2-kanal residence is organized as two floating horizontal planes. The ground level anchors into natural bedrock with engineered retaining systems while the upper level cantilevers outward to frame unobstructed sunset views over the valley.",
    specs: {
      client: "Private Residential Commission",
      structuralSystem: "Steel-Concrete Hybrid Frame with Post-Tensioned Slabs",
      primaryMaterials: ["Unfilled Travertine", "Exposed Architectural Concrete", "Charred Cedar", "Low-E Double Glazing"],
      siteArea: "2 Kanal (1,000 sq. yards)",
      builtUpArea: "11,500 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2023)",
    },
  },
  {
    id: "chak-shahzad-pavilion",
    code: "MA-ISB-09",
    title: "Chak Shahzad Estate & Pavilion",
    category: "Cultural",
    location: "Chak Shahzad, Islamabad",
    year: "2022",
    area: "6,400 sq.ft",
    image: "/images/chak-shahzad-pavilion.jpg",
    gallery: [
      "/images/chak-shahzad-pavilion.jpg",
      "/images/f11-studio-headquarters.jpg"
    ],
    aspectRatio: "4/3",
    summary: "A meditative pavilion combining slatted sheesham louvers, exposed aggregate, and indirect zenithal daylight.",
    narrative: "Located in the pastoral farm-enclaves of Chak Shahzad, this pavilion serves as a garden sanctuary for cultural gatherings. Engineered timber trusses and slatted screens filter the harsh afternoon sun into dancing vertical stripes across cast terrazzo ground planes.",
    specs: {
      client: "Private Farmhouse Commission",
      structuralSystem: "Exposed Aggregate Concrete & Timber Trusses",
      primaryMaterials: ["Raw Concrete", "FSC-certified Sheesham Wood", "Cast Terrazzo", "Brushed Brass Accents"],
      siteArea: "4 Acres",
      builtUpArea: "6,400 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2022)",
    },
  },
  {
    id: "murree-alpine-retreat",
    code: "MA-MUR-02",
    title: "Murree Hills Alpine Residence",
    category: "Residential",
    location: "Murree Hills / Bhurban",
    year: "2022",
    area: "7,800 sq.ft",
    image: "/images/murree-alpine-retreat.jpg",
    gallery: [
      "/images/murree-alpine-retreat.jpg"
    ],
    aspectRatio: "3/4",
    summary: "Stepped mountain retreat anchored by local quartzite masonry and black steel frames framing alpine pine forests.",
    narrative: "Perched on a steep hillside slope, this residence responds to heavy mountain snowfall and seismic loads. Engineered stone retaining walls transition into minimalist steel-and-glass cantilevered modules that float effortlessly above the forest floor.",
    specs: {
      client: "Private Alpine Estate",
      structuralSystem: "Structural Steel Cantilever with Stone Retaining Cores",
      primaryMaterials: ["Local Murree Quartzite", "Blackened Steel", "Triple Glazed Low-E Glass"],
      siteArea: "1.8 Acres",
      builtUpArea: "7,800 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2022)",
    },
  },
  {
    id: "lahore-gallery-atrium",
    code: "MA-LHR-06",
    title: "Gulberg Contemporary Gallery",
    category: "Commercial",
    location: "Gulberg III, Lahore",
    year: "2023",
    area: "12,400 sq.ft",
    image: "/images/gulberg-gallery.jpg",
    gallery: [
      "/images/gulberg-gallery.jpg"
    ],
    aspectRatio: "square",
    summary: "Monolithic commercial gallery space with sculptured concrete staircases and indirect zenithal daylight.",
    narrative: "Transforming urban commercial architecture into an introspective sanctuary, this gallery features monolithic plaster walls, long-span column-free exhibit halls, and floating concrete staircases illuminated by daylight monitors.",
    specs: {
      client: "Canvas Art Collective",
      structuralSystem: "Cast Concrete Monolithic Core & Post-Tensioned Slabs",
      primaryMaterials: ["Micro-cement", "Mineral Plaster", "Black Steel Railings", "Acoustic Panels"],
      siteArea: "15,000 sq.ft",
      builtUpArea: "12,400 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2023)",
    },
  },
  {
    id: "f11-studio-annex",
    code: "MA-ISB-11",
    title: "Sector F-11 Design Studio & Headquarters",
    category: "Workspace",
    location: "Street 4, Sector F-11, Islamabad",
    year: "2024",
    area: "6,200 sq.ft",
    image: "/images/f11-studio-headquarters.jpg",
    gallery: [
      "/images/f11-studio-headquarters.jpg"
    ],
    aspectRatio: "3/4",
    summary: "The main design studio, engineering lab and material workshop of Mark Associates located in Sector F-11, Islamabad.",
    narrative: "Designed as our working architectural and structural laboratory in Sector F-11, this studio showcases bespoke walnut millwork, structural steel prototypes, clay-rendered acoustic surfaces, and 1:1 physical sample mockups.",
    specs: {
      client: "Mark Associates Practice",
      structuralSystem: "Brick Masonry & Steel Portal Frames",
      primaryMaterials: ["Clay Plaster", "Solid Walnut", "Anodized Aluminum", "Linen"],
      siteArea: "600 sq. yards",
      builtUpArea: "6,200 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2024)",
    },
  },
];

export const ARCHIVE_PROJECTS = [
  FEATURED_PROJECT,
  ...PROJECTS,
  {
    id: "rawal-lake-house",
    code: "MA-ISB-07",
    title: "Rawal Lake Minimalist Villa",
    category: "Residential" as const,
    location: "Lake View Enclave, Islamabad",
    year: "2024",
    area: "8,900 sq.ft",
    image: "/images/rawal-lake-villa.jpg",
    gallery: ["/images/rawal-lake-villa.jpg"],
    aspectRatio: "4/3" as const,
    summary: "Lakeside sanctuary with reflective water ponds and automated glass pocket walls.",
    narrative: "Organized as two parallel travertine bars separated by an internal water pond, engineered with slender structural steel columns.",
    specs: {
      structuralSystem: "Slender Steel Columns & Concrete Slabs",
      primaryMaterials: ["Unfilled Travertine", "Thermo-treated Ash", "Reflective Black Granite Pools"],
      siteArea: "1.5 Acres",
      builtUpArea: "8,900 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2024)",
    },
  },
  {
    id: "f7-urban-residence",
    code: "MA-ISB-01",
    title: "Sector F-7 Minimalist Villa",
    category: "Residential" as const,
    location: "Sector F-7/2, Islamabad",
    year: "2021",
    area: "7,500 sq.ft (1 Kanal)",
    image: "/images/f7-urban-residence.jpg",
    gallery: ["/images/f7-urban-residence.jpg"],
    aspectRatio: "3/4" as const,
    summary: "Urban residential sanctuary featuring internal courtyard climate regulation.",
    narrative: "An introverted urban sanctuary addressing urban privacy without compromising natural light, supported by high-strength structural masonry and concrete framing.",
    specs: {
      structuralSystem: "Cast Concrete & Brick Core",
      primaryMaterials: ["White Concrete", "Local Limestone", "Oiled Oak"],
      siteArea: "1 Kanal",
      builtUpArea: "7,500 sq.ft",
      leadArchitect: "Mark Associates (Architectural & Structural Firm)",
      status: "Completed (2021)",
    },
  },
];
