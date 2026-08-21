import { useState } from "react";
import { ArrowRight, ChevronDown, Check, Building2, Palette, Map, Eye } from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  deliverables: string[];
  description: string;
  leadTime: string;
}

export function CapabilitiesSection({ onStartProject }: { onStartProject?: () => void }) {
  const [expandedId, setExpandedId] = useState<string | null>("architecture");

  const services: ServiceItem[] = [
    {
      id: "architecture",
      title: "Architectural Design",
      subtitle: "Residential Villas, Commercial Plazas & Cultural Landmarks",
      icon: Building2,
      description:
        "Comprehensive architectural design from initial concept morphology and zoning permissions through complete CDA submission sets, aesthetic elevation development, and construction supervision.",
      deliverables: [
        "Schematic Spatial Form & Conceptual Floor Plans",
        "Climatic Passive Solar & Wind Optimization",
        "Comprehensive Municipal Approval Sets (CDA/RDA/DHA/Bahria)",
        "Tectonic Façade Detailing & Material Selection",
        "On-Site Architectural Supervision & Quality Assurance",
      ],
      leadTime: "4 – 16 Weeks",
    },
    {
      id: "structural-engineering",
      title: "Structural Engineering",
      subtitle: "Seismic Analysis, Foundation Engineering & Post-Tensioned Systems",
      icon: Building2,
      description:
        "High-performance structural analysis and engineering design. We calculate seismic loads, design long-span post-tensioned slabs, cantilever frameworks, and robust deep foundations with precision modeling.",
      deliverables: [
        "Full Structural Design & Calculation Reports (ETABS / SAFE)",
        "Seismic Zone 2B/3/4 Resistance & Dynamic Load Modeling",
        "Post-Tensioned Slab & Cantilever Engineering Details",
        "Reinforced Concrete (RCC) & Steel Structural Framing Schedules",
        "Soil Mechanics, Raft & Pile Foundation Engineering",
      ],
      leadTime: "3 – 8 Weeks",
    },
    {
      id: "interior",
      title: "Interior Architecture",
      subtitle: "Bespoke Spatial Atmospheres & Millwork",
      icon: Palette,
      description:
        "Custom interior environments crafted as seamless continuations of the architectural envelope. We design bespoke furniture, custom joinery details, curated lighting plans, and tactile material finishes.",
      deliverables: [
        "Spatial Layout & Custom Joinery Millwork Details",
        "Curated Architectural Lighting Choreography",
        "Bespoke Material & Fabric Sourcing (Stone, Timber, Metal)",
        "Sanitaryware, Fixtures & Hardware Specifications",
        "Acoustic & Environmental Comfort Integration",
      ],
      leadTime: "3 – 8 Weeks",
    },
    {
      id: "master-planning",
      title: "Master Planning & Construction Execution",
      subtitle: "Land Development & Turnkey Project Management",
      icon: Map,
      description:
        "Holistic planning and construction management for residential enclaves, commercial plazas, and large-scale farmhouses with full contractor oversight and bill of quantities (BOQ) auditing.",
      deliverables: [
        "Topographical & Site Contour Environmental Analysis",
        "Comprehensive Bill of Quantities (BOQ) & Cost Estimation",
        "Contractor Tendering & Construction Stage Milestone Audits",
        "Infrastructure & Permaculture Integration Guidelines",
        "Material Testing & Structural Verification",
      ],
      leadTime: "4 – 12 Months",
    },
    {
      id: "visualization",
      title: "Design Visualization & 3D Simulation",
      subtitle: "Photorealistic 8K Renders & Cinematic VR",
      icon: Eye,
      description:
        "Ultra-high fidelity architectural simulation and cinematic walk-throughs that convey light, shadow, texture, and structural scale before breaking ground.",
      deliverables: [
        "High-Resolution 8K Editorial Exterior & Interior Renders",
        "Atmospheric Cinematic Animations & Video Walkthroughs",
        "Daylight & Shadow Studies across 365-Day Cycles",
        "Physical 3D Architectural Scale Study Models",
        "Marketing & Client Presentation Monograph Prep",
      ],
      leadTime: "1 – 3 Weeks",
    },
  ];

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="services" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 bg-[#f4f1eb]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-[#d8d3c9] pt-8 mb-12">
          <div className="md:col-span-3 flex items-start gap-3 mb-6 md:mb-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47] mt-1.5" />
            <h2 className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              03 / Capabilities
            </h2>
          </div>

          <div className="md:col-span-9">
            <p className="font-['EB_Garamond'] text-2xl md:text-3xl text-[#181818] mb-4">
              Integrated design disciplines executing projects from raw earth to finished detail.
            </p>
          </div>
        </div>

        {/* Interactive Accordion List */}
        <div className="border-t border-[#d8d3c9]">
          {services.map((srv, idx) => {
            const isExpanded = expandedId === srv.id;
            const Icon = srv.icon;

            return (
              <div
                key={srv.id}
                className="border-b border-[#d8d3c9] transition-colors"
              >
                {/* Header Row */}
                <div
                  onClick={() => toggleExpand(srv.id)}
                  className="w-full py-6 md:py-8 flex justify-between items-center cursor-pointer group hover:bg-[#f0eee8]/50 px-2 transition-all"
                >
                  <div className="flex items-baseline gap-4 md:gap-8">
                    <span className="font-mono text-xs text-[#c65d47] font-semibold">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-['EB_Garamond'] text-2xl md:text-4xl text-[#181818] group-hover:text-[#c65d47] group-hover:pl-2 transition-all duration-300">
                        {srv.title}
                      </h3>
                      <p className="font-['Manrope'] text-xs text-[#5f5a52] hidden sm:block mt-1">
                        {srv.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-xs font-['Manrope'] uppercase tracking-wider text-[#5f5a52] hidden md:inline">
                      {srv.leadTime}
                    </span>
                    <div
                      className={`p-2 border border-[#d8d3c9] group-hover:border-[#181818] transition-transform duration-300 ${
                        isExpanded ? "rotate-180 bg-[#181818] text-[#f4f1eb]" : "text-[#181818]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="pb-8 pt-2 px-4 md:px-14 grid grid-cols-1 md:grid-cols-12 gap-8 animate-fade-in">
                    <div className="md:col-span-6 space-y-4">
                      <h4 className="font-['Manrope'] text-xs font-bold uppercase tracking-widest text-[#181818]">
                        Discipline Scope & Approach
                      </h4>
                      <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
                        {srv.description}
                      </p>
                      <div className="pt-2">
                        <button
                          onClick={onStartProject}
                          className="inline-flex items-center gap-2 font-['Manrope'] text-xs uppercase tracking-widest font-semibold text-[#c65d47] hover:text-[#181818] hover-underline"
                        >
                          <span>Commission {srv.title}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-6 bg-[#f0eee8] p-5 border border-[#d8d3c9] space-y-3">
                      <h4 className="font-['Manrope'] text-xs font-bold uppercase tracking-widest text-[#181818]">
                        Key Deliverables
                      </h4>
                      <ul className="space-y-2 font-['Manrope'] text-xs text-[#5f5a52]">
                        {srv.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#c65d47] font-bold mt-0.5">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
