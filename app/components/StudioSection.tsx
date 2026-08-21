import { useState } from "react";
import { ArrowRight, Compass, ShieldCheck, Sparkles } from "lucide-react";
import { StudioModal } from "./StudioModal";

export function StudioSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="studio" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 bg-[#f4f1eb] relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-[#d8d3c9] pt-8">
          <div className="md:col-span-3 flex items-start gap-3 mb-4 md:mb-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47] mt-1.5" />
            <h2 className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              01 / Studio
            </h2>
          </div>

          {/* Statement and Story */}
          <div className="md:col-span-8 md:col-start-5">
            <h3 className="font-['EB_Garamond'] text-2xl sm:text-4xl md:text-5xl lg:text-[52px] text-[#181818] leading-[1.18] font-normal">
              Architecture and structural engineering united in quiet precision. We create built environments shaped by context, structural logic, and natural light.
            </h3>

            <p className="mt-6 sm:mt-8 font-['Manrope'] text-[#5f5a52] text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl">
              Operating as a unified architectural and structural engineering practice in Islamabad, Mark Associates delivers private residences, commercial landmarks, and master plans characterized by tectonic integrity, seismic stability, and refined spatial minimalism.
            </p>

            {/* Responsive Grid Highlights */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 my-8 sm:my-10 pt-6 sm:pt-8 border-t border-[#d8d3c9]/60">
              <div className="space-y-1">
                <span className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818]">14+</span>
                <p className="font-['Manrope'] text-[10px] sm:text-xs uppercase tracking-wider text-[#5f5a52]">
                  Years Practice
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818]">45+</span>
                <p className="font-['Manrope'] text-[10px] sm:text-xs uppercase tracking-wider text-[#5f5a52]">
                  Engineered & Built
                </p>
              </div>
              <div className="space-y-1">
                <span className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818]">100%</span>
                <p className="font-['Manrope'] text-[10px] sm:text-xs uppercase tracking-wider text-[#5f5a52]">
                  Structural Integrity
                </p>
              </div>
            </div>

            {/* Interactive Button */}
            <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#181818] px-6 py-3.5 font-['Manrope'] text-xs font-semibold text-[#181818] uppercase tracking-[0.15em] transition-all duration-300 hover:bg-[#181818] hover:text-[#f4f1eb] group"
              >
                <span>About the Firm & Engineering</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Studio Modal */}
      <StudioModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
}
