import { ArrowRight, Maximize2 } from "lucide-react";
import { FEATURED_PROJECT, type Project } from "../data/projects";

interface FeaturedProjectProps {
  onSelectProject: (project: Project) => void;
}

export function FeaturedProject({ onSelectProject }: FeaturedProjectProps) {
  return (
    <section className="py-12 sm:py-16 md:py-24 w-full bg-[#f4f1eb]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mb-4 sm:mb-6">
        <div className="border-b border-[#d8d3c9] pb-3 sm:pb-4 flex justify-between items-end">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#c65d47]" />
            <h2 className="font-['Manrope'] text-xs font-semibold text-[#5f5a52] uppercase tracking-[0.2em]">
              Featured Work
            </h2>
          </div>
          <span className="font-['Manrope'] text-[10px] sm:text-[11px] text-[#5f5a52] uppercase tracking-wider hidden sm:inline">
            Monograph 01 / Selected Project
          </span>
        </div>
      </div>

      {/* Full Bleed Image Container */}
      <div
        onClick={() => onSelectProject(FEATURED_PROJECT)}
        className="w-full h-[45vh] sm:h-[60vh] md:h-[75vh] relative img-zoom-container cursor-pointer group bg-[#181818]"
      >
        <img
          src={FEATURED_PROJECT.image}
          alt="Minimalist contemporary art gallery interior with polished concrete floors and soaring ceilings during golden hour"
          className="w-full h-full object-cover img-zoom brightness-[0.95] group-hover:brightness-100 transition-all duration-700"
        />

        {/* Hover overlay hint */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
          <div className="px-5 py-3 bg-[#f4f1eb]/90 backdrop-blur-sm text-[#181818] font-['Manrope'] text-xs uppercase tracking-widest font-semibold flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            <Maximize2 className="w-4 h-4 text-[#c65d47]" />
            <span>Open Project Dossier</span>
          </div>
        </div>
      </div>

      {/* Caption & Story Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 bg-[#f4f1eb]">
        <div className="md:col-span-5">
          <span className="text-[10px] font-['Manrope'] font-bold text-[#c65d47] uppercase tracking-[0.2em] block mb-1">
            Featured Residence
          </span>
          <h3
            onClick={() => onSelectProject(FEATURED_PROJECT)}
            className="font-['EB_Garamond'] text-2xl sm:text-3xl md:text-4xl text-[#181818] mb-2 cursor-pointer hover:text-[#c65d47] transition-colors"
          >
            {FEATURED_PROJECT.title}
          </h3>
          <p className="font-['Manrope'] text-xs uppercase tracking-wider text-[#5f5a52]">
            {FEATURED_PROJECT.category} • {FEATURED_PROJECT.location} • {FEATURED_PROJECT.year}
          </p>
        </div>

        <div className="md:col-span-7 flex flex-col justify-between space-y-4">
          <p className="font-['Manrope'] text-xs sm:text-sm text-[#5f5a52] leading-relaxed">
            {FEATURED_PROJECT.summary}
          </p>
          <div>
            <button
              onClick={() => onSelectProject(FEATURED_PROJECT)}
              className="inline-flex items-center gap-2 font-['Manrope'] text-xs font-semibold text-[#181818] uppercase tracking-[0.15em] hover:text-[#c65d47] transition-colors group"
            >
              <span>Explore Architectural Specs & Drawings</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
