import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import type { Route } from "./+types/project-detail";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { ARCHIVE_PROJECTS, type Project } from "../data/projects";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, MapPin, Calendar, Layers, ShieldCheck, ArrowUpRight } from "lucide-react";

export function meta({ params }: Route.MetaArgs) {
  const project = ARCHIVE_PROJECTS.find((p) => p.id === params.id);
  const title = project
    ? `${project.title} | MARK ASSOCIATES`
    : "Project Dossier | MARK ASSOCIATES";
  return [
    { title },
    {
      name: "description",
      content: project?.summary || "Architectural & structural project dossier by MARK ASSOCIATES.",
    },
  ];
}

export default function ProjectDetailPage() {
  const params = useParams();
  const navigate = useNavigate();
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const projectIndex = ARCHIVE_PROJECTS.findIndex((p) => p.id === params.id);
  const project = projectIndex !== -1 ? ARCHIVE_PROJECTS[projectIndex] : ARCHIVE_PROJECTS[0];

  const prevProject =
    projectIndex > 0 ? ARCHIVE_PROJECTS[projectIndex - 1] : ARCHIVE_PROJECTS[ARCHIVE_PROJECTS.length - 1];
  const nextProject =
    projectIndex < ARCHIVE_PROJECTS.length - 1 ? ARCHIVE_PROJECTS[projectIndex + 1] : ARCHIVE_PROJECTS[0];

  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.image];

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#181818] relative">
      <BlueprintGrid isActive={blueprintMode} />

      <Header
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode(!blueprintMode)}
      />

      <main className="pt-36 md:pt-44 pb-24 max-w-7xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Top Breadcrumb & Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-[#d8d3c9] pb-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-['Manrope'] text-[#5f5a52]">
            <Link to="/" className="hover:text-[#181818] uppercase tracking-wider">Home</Link>
            <span>/</span>
            <Link to="/projects" className="hover:text-[#181818] uppercase tracking-wider">Projects</Link>
            <span>/</span>
            <span className="text-[#181818] font-bold uppercase tracking-wider">{project.title}</span>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-['Manrope'] font-semibold uppercase tracking-widest text-[#181818] hover:text-[#c65d47] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Works</span>
          </Link>
        </div>

        {/* Project Header Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          <div className="lg:col-span-8">
            <span className="font-['Manrope'] text-xs font-bold text-[#c65d47] uppercase tracking-[0.2em] block mb-2">
              {project.code} • {project.category}
            </span>
            <h1 className="font-['EB_Garamond'] text-4xl sm:text-6xl md:text-7xl text-[#181818] leading-[1.02] font-normal">
              {project.title}
            </h1>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-end">
            <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
              {project.summary}
            </p>
          </div>
        </div>

        {/* Main Gallery Carousel */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-[#181818] overflow-hidden border border-[#d8d3c9] mb-12">
          <img
            src={images[activeImageIndex]}
            alt={`${project.title} view ${activeImageIndex + 1}`}
            className="w-full h-full object-cover transition-all duration-700"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={() =>
                  setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length)
                }
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[#f4f1eb]/90 hover:bg-[#f4f1eb] text-[#181818] transition-colors shadow-lg"
                aria-label="Previous view"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() =>
                  setActiveImageIndex((prev) => (prev + 1) % images.length)
                }
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[#f4f1eb]/90 hover:bg-[#f4f1eb] text-[#181818] transition-colors shadow-lg"
                aria-label="Next view"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 flex gap-2 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImageIndex(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      activeImageIndex === i ? "bg-[#c65d47] w-6" : "bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          <div className="absolute bottom-4 right-6 bg-[#181818]/80 text-[#f4f1eb] px-3 py-1 text-[11px] font-['Manrope'] uppercase tracking-widest">
            Plate 0{activeImageIndex + 1} / 0{images.length}
          </div>
        </div>

        {/* Specifications & Architectural Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#d8d3c9] pb-16 mb-16">
          {/* Left: Narrative */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-['EB_Garamond'] text-3xl text-[#181818] mb-4">
                Spatial Conception & Contextual Dialogue
              </h2>
              <p className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] leading-relaxed">
                {project.narrative}
              </p>
            </div>

            <div className="p-6 bg-[#f0eee8] border-l-2 border-[#181818]">
              <p className="font-['EB_Garamond'] text-xl md:text-2xl text-[#181818] italic">
                "The building does not impose upon its landscape; it recedes, framing shadows, breezes, and geological memory."
              </p>
            </div>

            <div>
              <h3 className="font-['EB_Garamond'] text-2xl text-[#181818] mb-3">
                Material Research & Detailing
              </h3>
              <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
                Every material used in {project.title} was subjected to climatic weathering analysis. The board-formed concrete was cast using locally milled timber forms, imparting a natural wood-grain texture to the structural mass.
              </p>
            </div>
          </div>

          {/* Right: Technical Specification Panel */}
          <div className="lg:col-span-5 bg-[#f0eee8] p-6 sm:p-8 border border-[#d8d3c9] space-y-6">
            <div className="flex items-center gap-2 border-b border-[#d8d3c9] pb-3">
              <div className="w-2 h-2 rounded-full bg-[#c65d47]" />
              <h3 className="font-['Manrope'] text-xs font-bold uppercase tracking-[0.2em] text-[#181818]">
                Tectonic Data Sheet
              </h3>
            </div>

            <div className="space-y-4 font-['Manrope'] text-xs">
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Location</span>
                <span className="font-semibold text-[#181818]">{project.location}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Year Completed</span>
                <span className="font-semibold text-[#181818]">{project.year}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Site Area</span>
                <span className="font-semibold text-[#181818]">{project.specs.siteArea}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Built-Up Area</span>
                <span className="font-semibold text-[#181818]">{project.specs.builtUpArea}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Structural System</span>
                <span className="font-medium text-[#181818] text-right max-w-xs">{project.specs.structuralSystem}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Lead Architect</span>
                <span className="font-semibold text-[#181818]">{project.specs.leadArchitect}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5f5a52]">Commission Status</span>
                <span className="font-bold text-[#c65d47]">{project.specs.status}</span>
              </div>
            </div>

            {/* Material Badges */}
            <div className="pt-4 border-t border-[#d8d3c9]">
              <span className="text-[10px] font-['Manrope'] font-bold uppercase tracking-wider text-[#5f5a52] block mb-2">
                Primary Material Palette
              </span>
              <div className="flex flex-wrap gap-2">
                {project.specs.primaryMaterials.map((mat, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 bg-[#ebe8e2] text-[#181818] text-xs font-['Manrope'] font-medium border border-[#d8d3c9]"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next / Previous Project Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
          <Link
            to={`/projects/${prevProject.id}`}
            className="p-6 bg-[#f0eee8] border border-[#d8d3c9] hover:border-[#181818] transition-all group flex flex-col justify-between"
          >
            <span className="text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-widest flex items-center gap-1 group-hover:text-[#c65d47]">
              <ChevronLeft className="w-3.5 h-3.5" /> Previous Commission
            </span>
            <div className="mt-3">
              <span className="text-[11px] font-mono text-[#c65d47]">{prevProject.code}</span>
              <h4 className="font-['EB_Garamond'] text-2xl text-[#181818]">{prevProject.title}</h4>
            </div>
          </Link>

          <Link
            to={`/projects/${nextProject.id}`}
            className="p-6 bg-[#f0eee8] border border-[#d8d3c9] hover:border-[#181818] transition-all group flex flex-col justify-between text-right"
          >
            <span className="text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-widest flex items-center justify-end gap-1 group-hover:text-[#c65d47]">
              Next Commission <ChevronRight className="w-3.5 h-3.5" />
            </span>
            <div className="mt-3">
              <span className="text-[11px] font-mono text-[#c65d47]">{nextProject.code}</span>
              <h4 className="font-['EB_Garamond'] text-2xl text-[#181818]">{nextProject.title}</h4>
            </div>
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
