import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/services";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { Building2, Palette, Map, Eye, ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Capabilities & Disciplines | MARK ASSOCIATES" },
    {
      name: "description",
      content:
        "Architectural design, structural engineering & analysis, interior architecture, master planning, and 3D architectural visualization services by MARK ASSOCIATES (Architectural & Structural Firm).",
    },
  ];
}

export default function ServicesPage() {
  const [blueprintMode, setBlueprintMode] = useState(false);

  const services = [
    {
      id: "architecture",
      title: "Building & Architectural Design",
      subtitle: "Residential Villas, Commercial Plazas & Institutional Buildings",
      icon: Building2,
      tag: "Core Architectural Discipline",
      description:
        "Our architectural team oversees commissions from initial zoning feasibility, massing studies, and municipal approval sets (CDA, RDA, DHA, Bahria) through construction detailing, interior coordination, and on-site builder supervision.",
      phases: [
        { name: "Phase 01: Concept & Spatial Morphology", duration: "3 – 5 Weeks" },
        { name: "Phase 02: Schematic Design & Municipal Approvals", duration: "4 – 6 Weeks" },
        { name: "Phase 03: Architectural BIM Coordination & Detailing", duration: "6 – 8 Weeks" },
        { name: "Phase 04: Contractor Tendering & Construction Admin", duration: "Ongoing on-site" },
      ],
      deliverables: [
        "1:100 & 1:50 Architectural Detailed Floor Plans & Elevations",
        "Climatic Passive Solar & Natural Cross-Ventilation Analysis",
        "CDA / RDA / Municipal Building Authority Submission Sets",
        "Material Specifications & Architectural Finishes Schedule",
        "Weekly On-Site Quality Assurance & Contractor Supervision",
      ],
    },
    {
      id: "structural-engineering",
      title: "Structural Engineering & Analysis",
      subtitle: "Seismic Design, Foundation Engineering & Post-Tensioned Slabs",
      icon: Building2,
      tag: "Core Structural Engineering",
      description:
        "Comprehensive structural engineering led by licensed PEC engineers. We perform high-accuracy computer-aided finite element analysis (FEA), seismic modeling (Zone 2B/3/4), wind load calculations, and long-span post-tensioned slab designs.",
      phases: [
        { name: "Phase 01: Geotechnical Soil Report Evaluation & Structural Scheme", duration: "2 – 3 Weeks" },
        { name: "Phase 02: 3D FEA Analysis & Seismic Load Modeling (ETABS/SAFE)", duration: "3 – 4 Weeks" },
        { name: "Phase 03: Detailed Reinforcement & Structural Steel Drafting", duration: "3 – 5 Weeks" },
        { name: "Phase 04: Steel Rebar Placement & Concrete Pour Inspections", duration: "Milestone based" },
      ],
      deliverables: [
        "Full Structural Calculation Reports & Vetting Documents",
        "Foundation Engineering (Raft, Isolated Footings, Deep Piles)",
        "Post-Tensioned Slabs, Shear Walls & Retaining Structure Blueprints",
        "Comprehensive Steel Reinforcement Schedules & Bar Bending Schedules (BBS)",
        "On-Site Rebar Binding, Concrete Slump & Compressive Test Certifications",
      ],
    },
    {
      id: "interior",
      title: "Interior Architecture",
      subtitle: "Bespoke Millwork, Curated Lighting & Tonal Envelopes",
      icon: Palette,
      tag: "Atmospheric Craft",
      description:
        "We approach interiors not as surface decoration, but as seamless volumetric continuations of the architectural structure. Every piece of built-in millwork and custom lighting element is tailored to the occupant's ritual.",
      phases: [
        { name: "Phase 01: Spatial Atmosphere & Lighting Strategy", duration: "3 – 4 Weeks" },
        { name: "Phase 02: Joinery & Custom Millwork Detailing", duration: "4 – 6 Weeks" },
        { name: "Phase 03: Material Procurement & Art Advisory", duration: "4 – 8 Weeks" },
        { name: "Phase 04: White-Glove Installation & Styling", duration: "Final 2 Weeks" },
      ],
      deliverables: [
        "Custom Joinery & Millwork Fabrication Drawings",
        "Architectural Lighting Layout & Dimming Choreography",
        "Stone, Timber, Metal & Fabric Material Palettes",
        "Sanitaryware, Hardware & Fixtures Specification",
        "Art Curation & Bespoke Furniture Procurement",
      ],
    },
    {
      id: "master-planning",
      title: "Master Planning & Turnkey Management",
      subtitle: "Urban Strategy, Land Enclaves & Construction Oversight",
      icon: Map,
      tag: "Macro Scale & Execution",
      description:
        "Responsible planning for large-scale acreage developments and turnkey project supervision that honors natural topography, surface hydrology, ecological flora preservation, and accurate cost forecasting.",
      phases: [
        { name: "Phase 01: Topographical & Hydrological Site Audit", duration: "4 – 8 Weeks" },
        { name: "Phase 02: Master Land Use & Zoning Framework", duration: "6 – 10 Weeks" },
        { name: "Phase 03: Infrastructure, BOQ & Execution Milestone Audits", duration: "Ongoing" },
      ],
      deliverables: [
        "Topographical Contour & Drainage Overlay Maps",
        "Phased Infrastructure & Road Network Schematics",
        "Detailed Bill of Quantities (BOQ) & Contractor Tender Documents",
        "Environmental Impact & Permaculture Strategies",
      ],
    },
    {
      id: "visualization",
      title: "Design Visualization & 3D Simulation",
      subtitle: "Photorealistic Simulation, 8K CGI & Cinematic VR",
      icon: Eye,
      tag: "Visual Laboratory",
      description:
        "High-end atmospheric visualization and cinematic simulations that allow clients and institutions to experience spatial volume, daylighting, and material texture prior to physical construction.",
      phases: [
        { name: "Phase 01: 3D Massing & Camera Composition Setup", duration: "1 – 2 Weeks" },
        { name: "Phase 02: PBR Material Shader & Sunlight Calibration", duration: "1 – 2 Weeks" },
        { name: "Phase 03: 8K Ultra-HD Rendering & Color Grading", duration: "1 Week" },
      ],
      deliverables: [
        "High-Resolution 8K Editorial Exterior & Interior Still Renders",
        "Cinematic 60fps 4K Video Flythrough Animations",
        "365-Day Solar Azimuth & Shadow Studies",
        "Physical 3D Scaled Architectural Models",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#181818] relative">
      <BlueprintGrid isActive={blueprintMode} />

      <Header
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode(!blueprintMode)}
      />

      <main className="pt-36 md:pt-44 pb-24 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Page Title */}
        <div className="border-b border-[#d8d3c9] pb-8 mb-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47]" />
            <span className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              Disciplines & Process
            </span>
          </div>

          <h1 className="font-['EB_Garamond'] text-5xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.05]">
            Capabilities
          </h1>
          <p className="font-['Manrope'] text-xs md:text-sm text-[#5f5a52] uppercase tracking-wider mt-2">
            Integrated Services Delivering Architectural Integrity from Concept to Realization
          </p>
        </div>

        {/* Services List */}
        <div className="space-y-16">
          {services.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={srv.id}
                id={srv.id}
                className="bg-[#f0eee8] border border-[#d8d3c9] p-8 md:p-12"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#d8d3c9] pb-6 mb-8">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-base font-bold text-[#c65d47]">
                      0{idx + 1}
                    </span>
                    <div>
                      <h2 className="font-['EB_Garamond'] text-3xl sm:text-4xl text-[#181818]">
                        {srv.title}
                      </h2>
                      <span className="font-['Manrope'] text-xs text-[#5f5a52] uppercase tracking-wider">
                        {srv.subtitle}
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 bg-[#ebe8e2] text-[#181818] text-xs font-['Manrope'] font-semibold uppercase tracking-wider border border-[#d8d3c9]">
                    {srv.tag}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <h4 className="text-xs font-['Manrope'] font-bold uppercase tracking-wider text-[#181818] mb-2">
                        Overview & Scope
                      </h4>
                      <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-xs font-['Manrope'] font-bold uppercase tracking-wider text-[#181818] mb-3">
                        Project Phasing Schedule
                      </h4>
                      <div className="space-y-2">
                        {srv.phases.map((ph, i) => (
                          <div
                            key={i}
                            className="p-3 bg-[#f4f1eb] border border-[#d8d3c9] flex justify-between items-center text-xs font-['Manrope']"
                          >
                            <span className="text-[#181818] font-medium">{ph.name}</span>
                            <span className="text-[#c65d47] font-semibold">{ph.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 bg-[#f4f1eb] p-6 border border-[#d8d3c9] flex flex-col justify-between space-y-6">
                    <div>
                      <h4 className="text-xs font-['Manrope'] font-bold uppercase tracking-wider text-[#181818] mb-4">
                        Key Deliverables Checklist
                      </h4>
                      <ul className="space-y-2.5 font-['Manrope'] text-xs text-[#5f5a52]">
                        {srv.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-[#c65d47] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-between p-3.5 bg-[#181818] text-[#f4f1eb] font-['Manrope'] text-xs uppercase tracking-widest font-semibold hover:bg-[#c65d47] transition-colors"
                    >
                      <span>Inquire About {srv.title}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 border-t border-[#d8d3c9] pt-12 flex flex-col sm:flex-row justify-between items-center gap-6 text-center sm:text-left">
          <div>
            <h3 className="font-['EB_Garamond'] text-3xl text-[#181818]">
              Ready to commission a bespoke design?
            </h3>
            <p className="font-['Manrope'] text-xs text-[#5f5a52] mt-1">
              Our studio reviews new project briefs on a rolling quarterly schedule.
            </p>
          </div>
          <Link
            to="/contact"
            className="px-8 py-4 bg-[#181818] text-[#f4f1eb] font-['Manrope'] text-xs uppercase tracking-widest font-semibold hover:bg-[#c65d47] transition-colors"
          >
            Start Project Consultation
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
