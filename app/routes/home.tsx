import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/home";
import { Header } from "../components/Header";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { Hero } from "../components/Hero";
import { StudioSection } from "../components/StudioSection";
import { FeaturedProject } from "../components/FeaturedProject";
import { SelectedWork } from "../components/SelectedWork";
import { PhilosophySection } from "../components/PhilosophySection";
import { CapabilitiesSection } from "../components/CapabilitiesSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { ProjectModal } from "../components/ProjectModal";
import { ProjectIndexModal } from "../components/ProjectIndexModal";
import type { Project } from "../data/projects";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "MARK ASSOCIATES | Architectural & Structural Firm" },
    {
      name: "description",
      content:
        "Digital monograph and portfolio for MARK ASSOCIATES (Architectural & Structural Firm). Contemporary architecture, structural engineering, interior environments, and master planning rooted in quiet precision, tectonic honesty, and natural light in Islamabad, Pakistan.",
    },
    { property: "og:title", content: "MARK ASSOCIATES | Architectural & Structural Firm" },
    {
      property: "og:description",
      content:
        "Multidisciplinary architectural design and structural engineering practice delivering high-end contemporary architecture, structural systems, and interior monographs in Islamabad, Pakistan.",
    },
    {
      property: "og:image",
      content: "/images/hero.jpg",
    },
  ];
}

export default function Home() {
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isIndexModalOpen, setIsIndexModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#181818] relative selection:bg-[#181818] selection:text-[#f4f1eb]">
      {/* Blueprint Grid Drafting Mode Overlay */}
      <BlueprintGrid isActive={blueprintMode} />

      {/* Fixed Sticky Header Navigation */}
      <Header
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode(!blueprintMode)}
        onOpenIndex={() => setIsIndexModalOpen(true)}
      />

      <main>
        {/* Full-Screen Hero Section */}
        <Hero />

        {/* 01 / Studio Section */}
        <StudioSection />

        {/* Featured Project Showcase */}
        <FeaturedProject onSelectProject={(p) => setSelectedProject(p)} />

        {/* 02 / Selected Works Grid */}
        <SelectedWork
          onSelectProject={(p) => setSelectedProject(p)}
          onOpenIndex={() => setIsIndexModalOpen(true)}
        />

        {/* Typographic Philosophy Section (SPACE, LIGHT, MATERIAL, CONTEXT) */}
        <PhilosophySection />

        {/* 03 / Capabilities & Disciplines */}
        <CapabilitiesSection />

        {/* 04 / Start a Project / Interactive Inquiry Builder */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenIndex={() => setIsIndexModalOpen(true)} />

      {/* Detailed Project Dossier Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Project Archive Catalog Index Modal */}
      <ProjectIndexModal
        isOpen={isIndexModalOpen}
        onClose={() => setIsIndexModalOpen(false)}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}
