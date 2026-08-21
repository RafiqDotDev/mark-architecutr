import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/journal";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { ArrowRight, BookOpen, Clock, Calendar } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Journal & Engineering Papers | MARK ASSOCIATES" },
    {
      name: "description",
      content:
        "Architectural essays, structural research papers, and spatial monographs published by MARK ASSOCIATES (Architectural & Structural Firm).",
    },
  ];
}

export default function JournalPage() {
  const [blueprintMode, setBlueprintMode] = useState(false);

  const essays = [
    {
      id: "tectonic-restraint",
      issue: "Monograph No. 14",
      date: "October 2024",
      readTime: "6 Min Read",
      title: "On Tectonic Restraint: Architectural Poise in Dense Urbanity",
      excerpt:
        "How quiet architectural volumes and clear structural grids restore human contemplative capacity in rapidly densifying Pakistani metropolitan landscapes.",
      content:
        "The contemporary city is saturated with visual noise. When architectural design attempts to out-shout its neighbors with fragmented facades and decorative acrobatics, it merely deepens the urban exhaustion. Restraint is not absence of ambition; it is the discipline to allow daylight, structural geometry, and material mass to perform without distraction.",
      author: "Mark Associates Architectural Studio",
    },
    {
      id: "thermal-mass",
      issue: "Technical Paper No. 13",
      date: "May 2024",
      readTime: "8 Min Read",
      title: "Seismic Design & Post-Tensioned Slabs in South Asia",
      excerpt:
        "Empirical thermodynamic and structural studies on post-tensioned concrete slabs, seismic dissipation joints, and courtyard microclimates in Islamabad.",
      content:
        "By integrating post-tensioned horizontal diaphragms with central vegetated courtyards, our engineering team demonstrated a 35% reduction in concrete volume while enhancing seismic shear resistance and reducing peak cooling loads across Islamabad's extreme summer climate.",
      author: "Mark Associates Structural Engineering Division",
    },
    {
      id: "quarry-honesty",
      issue: "Research Note No. 12",
      date: "November 2023",
      readTime: "5 Min Read",
      title: "Geology as Structure: Regional Limestone & Concrete",
      excerpt:
        "A photo-essay documenting quarry extraction methods, aggregate gradations, and compressive performance of indigenous stone.",
      content:
        "When we specify limestone extracted within a 100km radius of the building site, the structure does not look imported from an alien catalog. It shares the chemical patina, compressive strength, and mineral coloration of the surrounding hills.",
      author: "Materials & Structural Lab",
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
              Studio Publications
            </span>
          </div>

          <h1 className="font-['EB_Garamond'] text-5xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.05]">
            Journal & Essays
          </h1>
          <p className="font-['Manrope'] text-xs md:text-sm text-[#5f5a52] uppercase tracking-wider mt-2">
            Architectural Theory, Material Research, and Spatial Field Notes
          </p>
        </div>

        {/* Essays List */}
        <div className="space-y-12">
          {essays.map((essay, idx) => (
            <article
              key={essay.id}
              className="bg-[#f0eee8] border border-[#d8d3c9] p-8 md:p-12 hover:border-[#181818] transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#d8d3c9] pb-4 mb-6">
                <span className="font-mono text-xs font-bold text-[#c65d47]">
                  {essay.issue}
                </span>
                <div className="flex items-center gap-4 text-xs font-['Manrope'] text-[#5f5a52]">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" /> {essay.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {essay.readTime}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-['EB_Garamond'] text-3xl sm:text-4xl md:text-5xl text-[#181818]">
                  {essay.title}
                </h2>
                <p className="font-['Manrope'] text-xs md:text-sm text-[#c65d47] font-semibold uppercase tracking-wider">
                  By {essay.author}
                </p>
                <p className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] leading-relaxed max-w-3xl">
                  {essay.excerpt}
                </p>
                <div className="p-6 bg-[#f4f1eb] border-l-2 border-[#181818] mt-4">
                  <p className="font-['EB_Garamond'] text-lg md:text-xl text-[#181818] italic leading-relaxed">
                    "{essay.content}"
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
