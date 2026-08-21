import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Layers, MapPin, Calendar, Ruler, User, Hammer, CheckCircle2 } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const images = project.gallery.length > 0 ? project.gallery : [project.image];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="bg-[#f4f1eb] text-[#181818] w-full max-w-5xl max-h-[92vh] overflow-y-auto border border-[#d8d3c9] shadow-2xl flex flex-col">
        
        {/* Modal Top Bar */}
        <div className="flex justify-between items-center px-6 md:px-8 py-5 border-b border-[#d8d3c9] bg-[#ebe8e2] sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <span className="font-['Manrope'] text-[11px] font-bold text-[#c65d47] uppercase tracking-[0.2em]">
              {project.code}
            </span>
            <span className="text-[#d8d3c9]">|</span>
            <span className="font-['Manrope'] text-xs font-semibold text-[#181818] uppercase tracking-wider">
              {project.title}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 border border-[#d8d3c9] hover:border-[#181818] text-[#181818] transition-colors"
            aria-label="Close project dossier"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-10 space-y-8">
          
          {/* Main Image Viewer */}
          <div className="relative w-full aspect-[16/9] md:aspect-[21/9] bg-[#181818] overflow-hidden border border-[#d8d3c9]">
            <img
              src={images[activeImageIndex]}
              alt={`${project.title} image ${activeImageIndex + 1}`}
              className="w-full h-full object-cover transition-all duration-500"
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-[#f4f1eb]/80 hover:bg-[#f4f1eb] text-[#181818] transition-colors"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-[#f4f1eb]/80 hover:bg-[#f4f1eb] text-[#181818] transition-colors"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImageIndex(i)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        activeImageIndex === i ? "bg-[#c65d47] w-5" : "bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Title & Metadata Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-b border-[#d8d3c9] pb-8">
            <div className="md:col-span-8">
              <span className="font-['Manrope'] text-xs uppercase tracking-[0.2em] text-[#c65d47] font-semibold">
                {project.category} Architecture
              </span>
              <h2 className="font-['EB_Garamond'] text-4xl sm:text-5xl text-[#181818] mt-1 mb-3">
                {project.title}
              </h2>
              <p className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] leading-relaxed">
                {project.summary}
              </p>
            </div>

            <div className="md:col-span-4 bg-[#f0eee8] p-5 border border-[#d8d3c9] space-y-3 font-['Manrope'] text-xs">
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Location</span>
                <span className="font-medium text-[#181818]">{project.location}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Year of Completion</span>
                <span className="font-medium text-[#181818]">{project.year}</span>
              </div>
              <div className="flex justify-between border-b border-[#d8d3c9]/60 pb-2">
                <span className="text-[#5f5a52]">Gross Built Area</span>
                <span className="font-medium text-[#181818]">{project.area}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5f5a52]">Status</span>
                <span className="font-semibold text-[#c65d47]">{project.specs.status}</span>
              </div>
            </div>
          </div>

          {/* Architectural Narrative */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-7 space-y-4">
              <h4 className="font-['EB_Garamond'] text-2xl text-[#181818]">
                Design Narrative & Spatial Concept
              </h4>
              <p className="font-['Manrope'] text-sm text-[#5f5a52] leading-relaxed">
                {project.narrative}
              </p>
              <div className="p-4 bg-[#f0eee8] border-l-2 border-[#181818] italic font-['EB_Garamond'] text-lg text-[#181818]">
                "Every angle was plotted to choreograph the passage of daylight across the tactile surfaces."
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="md:col-span-5 space-y-4">
              <h4 className="font-['EB_Garamond'] text-2xl text-[#181818]">
                Tectonic Specifications
              </h4>
              <div className="space-y-3 font-['Manrope'] text-xs">
                <div className="p-3 bg-[#f0eee8] border border-[#d8d3c9]">
                  <span className="text-[#5f5a52] uppercase tracking-wider block text-[10px] font-bold">
                    Structural System
                  </span>
                  <p className="text-[#181818] font-medium mt-1">
                    {project.specs.structuralSystem}
                  </p>
                </div>

                <div className="p-3 bg-[#f0eee8] border border-[#d8d3c9]">
                  <span className="text-[#5f5a52] uppercase tracking-wider block text-[10px] font-bold">
                    Primary Material Palette
                  </span>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {project.specs.primaryMaterials.map((mat, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-[#ebe8e2] text-[#181818] text-[11px] font-medium border border-[#d8d3c9]"
                      >
                        {mat}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-3 bg-[#f0eee8] border border-[#d8d3c9]">
                  <span className="text-[#5f5a52] uppercase tracking-wider block text-[10px] font-bold">
                    Lead Architectural Team
                  </span>
                  <p className="text-[#181818] font-medium mt-1">
                    {project.specs.leadArchitect}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 md:px-8 py-4 border-t border-[#d8d3c9] bg-[#ebe8e2] flex justify-between items-center sticky bottom-0 z-20">
          <span className="text-xs text-[#5f5a52] font-['Manrope']">
            Archive Reference: {project.code}
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-[#181818] text-[#f4f1eb] text-xs font-['Manrope'] uppercase tracking-widest hover:bg-[#c65d47] transition-colors"
          >
            Close Project
          </button>
        </div>

      </div>
    </div>
  );
}
