import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/studio";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { Compass, BookOpen, Layers, Award, CheckCircle2, ArrowRight } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Firm & Practice Monograph | MARK ASSOCIATES" },
    {
      name: "description",
      content:
        "Learn about MARK ASSOCIATES (Architectural & Structural Firm), our multidisciplinary practice ethos, structural engineering rigor, and our material laboratory in Islamabad.",
    },
  ];
}

export default function StudioPage() {
  const [blueprintMode, setBlueprintMode] = useState(false);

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
              Firm Monograph
            </span>
          </div>

          <h1 className="font-['EB_Garamond'] text-5xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.05]">
            The Firm
          </h1>
          <p className="font-['Manrope'] text-xs md:text-sm text-[#5f5a52] uppercase tracking-wider mt-2">
            MARK ASSOCIATES — Architectural Design & Structural Engineering Practice
          </p>
        </div>

        {/* Section 1: Editorial Ethos Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="font-['EB_Garamond'] text-3xl sm:text-4xl md:text-5xl text-[#181818] leading-[1.15]">
              "Architecture is an act of structural clarity and quiet spatial poise. We build environments where structural logic empowers human living."
            </h2>
            <p className="font-['Manrope'] text-[#5f5a52] text-sm md:text-base leading-relaxed">
              Founded in Islamabad, Mark Associates operates as an integrated architectural and structural engineering firm. Our multidisciplinary approach bridges the divide between pure architectural design and structural engineering execution, delivering projects that are aesthetically serene and structurally invincible.
            </p>
            <p className="font-['Manrope'] text-[#5f5a52] text-sm md:text-base leading-relaxed">
              From luxury residential villas in Sector F-11, F-7, and E-7 to large-scale farmhouses in Chak Shahzad and multi-storey commercial plazas in Lahore and Islamabad, our portfolio reflects a disciplined adherence to raw materiality, seismic safety, and passive solar balance.
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#f0eee8] p-8 border border-[#d8d3c9] space-y-6 flex flex-col justify-between">
            <div>
              <span className="font-['Manrope'] text-xs uppercase tracking-widest text-[#c65d47] font-bold block mb-2">
                Firm Benchmarks
              </span>
              <div className="space-y-4 pt-2">
                <div>
                  <span className="font-['EB_Garamond'] text-4xl text-[#181818] block">2012</span>
                  <span className="text-xs font-['Manrope'] text-[#5f5a52] uppercase">Established in Islamabad</span>
                </div>
                <div>
                  <span className="font-['EB_Garamond'] text-4xl text-[#181818] block">45+</span>
                  <span className="text-xs font-['Manrope'] text-[#5f5a52] uppercase">Built & Engineered Projects</span>
                </div>
                <div>
                  <span className="font-['EB_Garamond'] text-4xl text-[#181818] block">100%</span>
                  <span className="text-xs font-['Manrope'] text-[#5f5a52] uppercase">Seismic & Tectonic Rigor</span>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="w-full py-3 bg-[#181818] text-[#f4f1eb] text-center font-['Manrope'] text-xs font-semibold uppercase tracking-widest hover:bg-[#c65d47] transition-colors"
            >
              Commission a Project
            </Link>
          </div>
        </div>

        {/* Section 2: Leadership Biography */}
        <div className="border-t border-[#d8d3c9] pt-16 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <div className="aspect-[3/4] bg-[#ebe8e2] border border-[#d8d3c9] p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-['Manrope'] uppercase tracking-widest text-[#c65d47] font-bold">
                    Firm Leadership
                  </span>
                  <h3 className="font-['EB_Garamond'] text-3xl text-[#181818] mt-2">
                    Mark Associates
                  </h3>
                  <span className="text-xs font-['Manrope'] text-[#5f5a52] uppercase">
                    Architectural & Structural Practice
                  </span>
                </div>

                <div className="space-y-2 pt-6 border-t border-[#d8d3c9] text-xs font-['Manrope'] text-[#5f5a52]">
                  <p>PEC Registered Structural Engineers</p>
                  <p>PCATP & IAP Chartered Architects</p>
                  <p>CDA & RDA Approved Consultants</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <span className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em] block">
                02 / Practice Philosophy
              </span>
              <h3 className="font-['EB_Garamond'] text-3xl sm:text-4xl text-[#181818]">
                Harmonizing Architectural Vision with Structural Precision
              </h3>
              <p className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] leading-relaxed">
                "Our practice is built on the tenet that architectural beauty and structural safety are not competing forces. When structural engineering is embedded into the initial conceptual sketch, buildings gain effortless elegance — cantilevered slabs float with purpose, internal spaces remain unobstructed by unnecessary columns, and raw materials age gracefully."
              </p>
              <p className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] leading-relaxed">
                Mark Associates has designed and supervised iconic private estates and commercial landmarks across Pakistan, earning trust through transparent execution, rigorous on-site quality control, and engineering innovation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-[#f0eee8] border border-[#d8d3c9] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c65d47] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-xs font-['Manrope'] text-[#181818]">Licensed Practice</h5>
                    <p className="text-xs text-[#5f5a52] font-['Manrope'] mt-0.5">PCATP & PEC Registered Consultancy</p>
                  </div>
                </div>
                <div className="p-4 bg-[#f0eee8] border border-[#d8d3c9] flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#c65d47] shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-xs font-['Manrope'] text-[#181818]">Structural FEA Analysis</h5>
                    <p className="text-xs text-[#5f5a52] font-['Manrope'] mt-0.5">ETABS, SAFE & BIM Integrated Modeling</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: The Material Laboratory */}
        <div className="border-t border-[#d8d3c9] pt-16 mb-20">
          <div className="mb-10">
            <span className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em] block mb-2">
              03 / Research & Prototyping
            </span>
            <h2 className="font-['EB_Garamond'] text-4xl sm:text-5xl text-[#181818]">
              The Studio Material Laboratory
            </h2>
            <p className="font-['Manrope'] text-sm text-[#5f5a52] max-w-2xl mt-2">
              Before construction begins, full-scale 1:1 material prototypes and joinery mockups are tested at our workshop.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Board-Formed Concrete",
                sub: "Local Pine Formwork",
                desc: "Custom aggregate blends with natural wood grain impressions and micro-chamfered reveals.",
              },
              {
                title: "Unfilled Travertine",
                sub: "Quarried in Balochistan",
                desc: "Honed stone slabs celebrating natural volcanic cavities and subtle beige tonalities.",
              },
              {
                title: "Charred Timber & Teak",
                sub: "Yakisugi Fire Preservation",
                desc: "Deep flame carbonization providing lifelong weatherproofing and velvety dark textures.",
              },
              {
                title: "Hand-Rubbed Steel",
                sub: "Micro-Oxidized Finish",
                desc: "Architectural steel elements sealed with natural beeswax for a tactile, glare-free finish.",
              },
            ].map((mat, i) => (
              <div key={i} className="p-6 bg-[#f0eee8] border border-[#d8d3c9]">
                <span className="text-[10px] font-['Manrope'] font-bold text-[#c65d47] uppercase">
                  Spec 0{i + 1}
                </span>
                <h4 className="font-['EB_Garamond'] text-2xl text-[#181818] mt-2 mb-1">{mat.title}</h4>
                <span className="text-xs font-['Manrope'] text-[#c65d47] font-semibold block mb-3">{mat.sub}</span>
                <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">{mat.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Honors & Awards */}
        <div className="border-t border-[#d8d3c9] pt-16">
          <div className="mb-8">
            <span className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em] block mb-2">
              04 / Recognition
            </span>
            <h2 className="font-['EB_Garamond'] text-4xl sm:text-5xl text-[#181818]">
              Selected Awards & Publications
            </h2>
          </div>

          <div className="divide-y divide-[#d8d3c9] bg-[#f0eee8] border border-[#d8d3c9]">
            {[
              { year: "2024", title: "National Architecture Design Excellence Award", org: "Institute of Architects Pakistan" },
              { year: "2023", title: "Featured in Architectural Review: South Asian Voices", org: "London, United Kingdom" },
              { year: "2022", title: "Nominated, Aga Khan Award for Architecture Cycle", org: "Geneva, Switzerland" },
              { year: "2021", title: "Best Sustainable Residential Project", org: "PCATP Design Forum" },
              { year: "2019", title: "Young Architect of the Year Citation", org: "South Asia Regional Council" },
            ].map((award, i) => (
              <div key={i} className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <h4 className="font-['EB_Garamond'] text-2xl text-[#181818]">{award.title}</h4>
                  <span className="font-['Manrope'] text-xs text-[#5f5a52]">{award.org}</span>
                </div>
                <span className="font-mono font-bold text-xs text-[#c65d47]">{award.year}</span>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
