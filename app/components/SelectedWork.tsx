import { useState } from "react";
import { ArrowRight, Compass } from "lucide-react";
import { PROJECTS, type Project } from "../data/projects";

interface SelectedWorkProps {
  onSelectProject: (project: Project) => void;
  onOpenIndex: () => void;
}

export function SelectedWork({ onSelectProject, onOpenIndex }: SelectedWorkProps) {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Residential", "Cultural", "Commercial", "Workspace"];

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 md:py-32 px-4 sm:px-8 md:px-16 bg-[#f4f1eb]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-[#d8d3c9] pt-8 mb-8 sm:mb-12">
          <div className="md:col-span-3 flex items-start gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47] mt-1.5" />
            <h2 className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              02 / Selected Work
            </h2>
          </div>

          {/* Interactive Filter Pills */}
          <div className="md:col-span-9 flex items-center gap-2 justify-start md:justify-end overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 text-xs font-['Manrope'] uppercase tracking-wider font-semibold border transition-all duration-300 whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? "bg-[#181818] text-[#f4f1eb] border-[#181818]"
                    : "bg-transparent text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818] hover:text-[#181818]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12 md:gap-y-20">
          
          {/* Project 01 - Large Spanning */}
          {filteredProjects[0] && (
            <div
              onClick={() => onSelectProject(filteredProjects[0])}
              className="md:col-span-7 group cursor-pointer"
            >
              <div className="img-zoom-container mb-4 sm:mb-6 bg-[#f0eee8] w-full aspect-[4/3] border border-[#d8d3c9]/60 relative">
                <img
                  src={filteredProjects[0].image}
                  alt={filteredProjects[0].title}
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#f4f1eb]/90 px-2.5 py-1 text-[10px] font-['Manrope'] uppercase font-semibold tracking-widest text-[#181818]">
                  {filteredProjects[0].code}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818] mb-1 group-hover:text-[#c65d47] transition-colors">
                    {filteredProjects[0].title}
                  </h3>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] uppercase tracking-wider">
                    {filteredProjects[0].category} • {filteredProjects[0].location}
                  </p>
                </div>
                <span className="font-['Manrope'] text-xs font-semibold text-[#181818]">
                  {filteredProjects[0].year}
                </span>
              </div>
            </div>
          )}

          {/* Project 02 - Offset Vertical Aspect */}
          {filteredProjects[1] && (
            <div
              onClick={() => onSelectProject(filteredProjects[1])}
              className="md:col-span-4 md:col-start-9 group cursor-pointer mt-0 md:mt-24"
            >
              <div className="img-zoom-container mb-4 sm:mb-6 bg-[#f0eee8] w-full aspect-[3/4] border border-[#d8d3c9]/60 relative">
                <img
                  src={filteredProjects[1].image}
                  alt={filteredProjects[1].title}
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#f4f1eb]/90 px-2.5 py-1 text-[10px] font-['Manrope'] uppercase font-semibold tracking-widest text-[#181818]">
                  {filteredProjects[1].code}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818] mb-1 group-hover:text-[#c65d47] transition-colors">
                    {filteredProjects[1].title}
                  </h3>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] uppercase tracking-wider">
                    {filteredProjects[1].category} • {filteredProjects[1].location}
                  </p>
                </div>
                <span className="font-['Manrope'] text-xs font-semibold text-[#181818]">
                  {filteredProjects[1].year}
                </span>
              </div>
            </div>
          )}

          {/* Project 03 - Offset Square Aspect */}
          {filteredProjects[2] && (
            <div
              onClick={() => onSelectProject(filteredProjects[2])}
              className="md:col-span-5 md:col-start-2 group cursor-pointer"
            >
              <div className="img-zoom-container mb-4 sm:mb-6 bg-[#f0eee8] w-full aspect-square border border-[#d8d3c9]/60 relative">
                <img
                  src={filteredProjects[2].image}
                  alt={filteredProjects[2].title}
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#f4f1eb]/90 px-2.5 py-1 text-[10px] font-['Manrope'] uppercase font-semibold tracking-widest text-[#181818]">
                  {filteredProjects[2].code}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818] mb-1 group-hover:text-[#c65d47] transition-colors">
                    {filteredProjects[2].title}
                  </h3>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] uppercase tracking-wider">
                    {filteredProjects[2].category} • {filteredProjects[2].location}
                  </p>
                </div>
                <span className="font-['Manrope'] text-xs font-semibold text-[#181818]">
                  {filteredProjects[2].year}
                </span>
              </div>
            </div>
          )}

          {/* Project 04 */}
          {filteredProjects[3] && (
            <div
              onClick={() => onSelectProject(filteredProjects[3])}
              className="md:col-span-5 md:col-start-8 group cursor-pointer mt-0 md:mt-12"
            >
              <div className="img-zoom-container mb-4 sm:mb-6 bg-[#f0eee8] w-full aspect-[4/3] border border-[#d8d3c9]/60 relative">
                <img
                  src={filteredProjects[3].image}
                  alt={filteredProjects[3].title}
                  className="w-full h-full object-cover img-zoom"
                />
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#f4f1eb]/90 px-2.5 py-1 text-[10px] font-['Manrope'] uppercase font-semibold tracking-widest text-[#181818]">
                  {filteredProjects[3].code}
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-['EB_Garamond'] text-2xl sm:text-3xl text-[#181818] mb-1 group-hover:text-[#c65d47] transition-colors">
                    {filteredProjects[3].title}
                  </h3>
                  <p className="font-['Manrope'] text-xs text-[#5f5a52] uppercase tracking-wider">
                    {filteredProjects[3].category} • {filteredProjects[3].location}
                  </p>
                </div>
                <span className="font-['Manrope'] text-xs font-semibold text-[#181818]">
                  {filteredProjects[3].year}
                </span>
              </div>
            </div>
          )}

        </div>

        {/* Complete Archive CTA */}
        <div className="flex justify-center mt-16 sm:mt-20">
          <button
            onClick={onOpenIndex}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 border border-[#181818] px-8 py-4 font-['Manrope'] text-xs font-semibold text-[#181818] uppercase tracking-[0.15em] transition-all duration-300 hover:bg-[#181818] hover:text-[#f4f1eb] group shadow-sm"
          >
            <Compass className="w-4 h-4 text-[#c65d47]" />
            <span>View Complete Project Index</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
