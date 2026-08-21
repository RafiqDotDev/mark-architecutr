import { useState } from "react";
import { X, Award, Compass, BookOpen, Layers, CheckCircle2 } from "lucide-react";

interface StudioModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function StudioModal({ isOpen, onClose }: StudioModalProps) {
  const [activeTab, setActiveTab] = useState<"ethos" | "leadership" | "materials" | "awards">("ethos");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-[#f4f1eb] text-[#181818] w-full max-w-4xl max-h-[90vh] overflow-y-auto border border-[#d8d3c9] shadow-2xl flex flex-col justify-between">
        
        {/* Header */}
        <div className="flex justify-between items-center px-8 py-6 border-b border-[#d8d3c9] bg-[#ebe8e2]">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47]" />
            <span className="font-['Manrope'] text-xs uppercase font-semibold tracking-[0.2em] text-[#181818]">
              Practice Monograph • MARK ASSOCIATES (Architectural & Structural Firm)
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-[#d8d3c9] hover:border-[#181818] text-[#181818] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#d8d3c9] px-8 bg-[#f0eee8] overflow-x-auto">
          {[
            { id: "ethos", label: "01. Ethos & Method", icon: Compass },
            { id: "leadership", label: "02. Multidisciplinary Team", icon: BookOpen },
            { id: "materials", label: "03. Engineering & Materials", icon: Layers },
            { id: "awards", label: "04. Recognition & Portfolio", icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 py-4 px-4 text-xs font-['Manrope'] uppercase tracking-wider font-semibold border-b-2 transition-all whitespace-nowrap ${
                  isActive
                    ? "border-[#c65d47] text-[#181818] bg-[#f4f1eb]"
                    : "border-transparent text-[#5f5a52] hover:text-[#181818]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-8 md:p-12">
          {activeTab === "ethos" && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-['EB_Garamond'] text-3xl md:text-4xl text-[#181818]">
                Architectural Form & Structural Integrity in Equilibrium
              </h3>
              <p className="font-['Manrope'] text-[#5f5a52] text-sm md:text-base leading-relaxed">
                Founded as an integrated architectural and structural engineering practice, Mark Associates approaches building as a unified dialogue between aesthetic purity and engineering mathematics. We eliminate the friction between architect and engineer, designing structures where structural columns, cantilever slabs, and load-bearing shear walls become key artistic expressions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#d8d3c9]">
                <div className="p-4 bg-[#f0eee8] border border-[#d8d3c9]">
                  <h4 className="font-['EB_Garamond'] text-xl mb-1 text-[#181818]">Integrated Structural Design</h4>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
                    Advanced FEA modeling, post-tensioned spans, and seismic optimization directly informing spatial plans.
                  </p>
                </div>
                <div className="p-4 bg-[#f0eee8] border border-[#d8d3c9]">
                  <h4 className="font-['EB_Garamond'] text-xl mb-1 text-[#181818]">Material Honesty</h4>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
                    Concrete remains concrete, stone reveals its geological stratification, and structural steel frames stand unmasked.
                  </p>
                </div>
                <div className="p-4 bg-[#f0eee8] border border-[#d8d3c9]">
                  <h4 className="font-['EB_Garamond'] text-xl mb-1 text-[#181818]">Tectonic Rigor</h4>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
                    Every joint, expansion gap, post-tension anchor, and reveal is detailed with millimetric precision.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "leadership" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <div className="w-full md:w-48 aspect-square bg-[#ebe8e2] border border-[#d8d3c9] flex items-center justify-center p-4">
                  <div className="text-center">
                    <span className="font-['EB_Garamond'] text-2xl block text-[#181818]">Mark Associates</span>
                    <span className="text-[10px] font-['Manrope'] uppercase tracking-widest text-[#c65d47] font-bold">
                      Principal Studio Team
                    </span>
                  </div>
                </div>
                <div className="flex-1 space-y-4">
                  <h3 className="font-['EB_Garamond'] text-3xl text-[#181818]">
                    Multidisciplinary Architecture & Engineering Leadership
                  </h3>
                  <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
                    Mark Associates is led by experienced senior architects, licensed structural engineers, and BIM specialists. With over a decade of practice spanning residential estates, multi-storey commercial complexes, and master planning across Islamabad, Rawalpindi, and Punjab, our team champions sustainable regional modernism and robust structural engineering.
                  </p>
                  <div className="flex flex-wrap gap-4 text-xs font-['Manrope'] font-semibold text-[#181818]">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-[#c65d47]" /> PEC Registered Structural Engineers
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-[#c65d47]" /> PCATP & IAP Licensed Architects
                    </span>
                    <span className="flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4 text-[#c65d47]" /> CDA & RDA Approved Firm
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "materials" && (
            <div className="space-y-6 animate-fade-in">
              <h3 className="font-['EB_Garamond'] text-3xl text-[#181818]">Structural Testing & Material Laboratory</h3>
              <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
                Before construction begins on any commission, full-scale 1:1 structural prototypes and material mockups are tested at our workshop. We test custom aggregate pours, stone fluting patterns, timber charring methods, and steel connection nodes.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                {[
                  { name: "Post-Tensioned Concrete", desc: "Long-span column-free spatial slabs" },
                  { name: "Unfilled Travertine", desc: "Sourced from Balochistan quarries" },
                  { name: "Engineered Structural Steel", desc: "High-grade seismic moment frames" },
                  { name: "Solid Teak Joinery", desc: "Sustainably harvested aged heartwood" },
                ].map((item, idx) => (
                  <div key={idx} className="p-4 bg-[#f0eee8] border border-[#d8d3c9]">
                    <span className="text-[10px] font-['Manrope'] text-[#c65d47] uppercase font-bold">
                      Spec 0{idx + 1}
                    </span>
                    <h5 className="font-['EB_Garamond'] text-base text-[#181818] mt-1">{item.name}</h5>
                    <p className="font-['Manrope'] text-[11px] text-[#5f5a52] mt-1">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "awards" && (
            <div className="space-y-4 animate-fade-in">
              <h3 className="font-['EB_Garamond'] text-3xl text-[#181818]">Selected Honors & Notable Commissions</h3>
              <div className="divide-y divide-[#d8d3c9] pt-2">
                {[
                  { year: "2024", title: "Excellence in Architectural & Structural Integration", org: "Regional Design Forum" },
                  { year: "2023", title: "Commercial Plaza Structural Engineering Benchmark", org: "Islamabad Chapter" },
                  { year: "2022", title: "Pioneering Sustainable Farmhouse Design", org: "Chak Shahzad Enclave" },
                  { year: "2021", title: "Best Sustainable Residential Architecture", org: "PCATP & PEC Design Review" },
                ].map((honor, idx) => (
                  <div key={idx} className="py-3 flex justify-between items-center">
                    <div>
                      <h5 className="font-['EB_Garamond'] text-lg text-[#181818]">{honor.title}</h5>
                      <span className="font-['Manrope'] text-xs text-[#5f5a52]">{honor.org}</span>
                    </div>
                    <span className="font-['Manrope'] text-xs font-bold text-[#c65d47]">{honor.year}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Action */}
        <div className="px-8 py-5 border-t border-[#d8d3c9] bg-[#ebe8e2] flex justify-between items-center">
          <span className="text-xs text-[#5f5a52] font-['Manrope']">
            MARK ASSOCIATES • Sector F-11, Islamabad, Pakistan
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#181818] text-[#f4f1eb] text-xs font-['Manrope'] uppercase tracking-widest hover:bg-[#c65d47] transition-colors"
          >
            Close Dossier
          </button>
        </div>

      </div>
    </div>
  );
}
