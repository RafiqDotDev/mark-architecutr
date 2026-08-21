import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/philosophy";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { Compass, Sun, Layers, Sparkles, ArrowRight } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Spatial Ideology & Philosophy | MARK ASSOCIATES" },
    {
      name: "description",
      content:
        "The architectural and structural tenets of MARK ASSOCIATES: Space as void, light as ephemeral material, structural honesty, and regional context.",
    },
  ];
}

export default function PhilosophyPage() {
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  const pillars = [
    {
      id: "space",
      word: "SPACE",
      tagline: "The Supremacy of the Void",
      icon: Compass,
      summary:
        "We do not build walls to enclose rooms; we orchestrate voids to invite freedom of motion, contemplation, and atmospheric breathing space.",
      content: [
        "In our practice, space is never an accidental byproduct left between structural columns. It is the primary sculpted substance.",
        "By carving deep internal courtyards, soaring vertical lightwells, and continuous sightlines that extend outward into the horizon, we create residences and cultural halls where the occupant feels liberated rather than confined.",
        "We rely on proportional harmonics derived from classical geometry, establishing an unspoken rhythm that puts mind and body at ease.",
      ],
      metric: "1:1 Void-to-Solid Ratio",
    },
    {
      id: "light",
      word: "LIGHT",
      tagline: "Ephemeral Geometry & Shadow Choreography",
      icon: Sun,
      summary:
        "Sunlight is our most versatile material. Through zenithal skylights and deep embrasures, we animate monolithic concrete with ever-evolving shadows.",
      content: [
        "Architecture comes alive only when the sun moves across its surfaces. In Pakistan's harsh sub-tropical solar climate, light cannot simply be invited in without discipline.",
        "We engineer deep reveals, perforated stone screens (jaalis), and recessed clerestory openings that filter blinding midday glare into soft, diffused illumination.",
        "At dusk, artificial illumination is hidden within architectural troughs, letting natural twilight slowly hand over the atmosphere to warm, ambient hearths.",
      ],
      metric: "100% Passive Solar Tuning",
    },
    {
      id: "material",
      word: "MATERIAL",
      tagline: "Geological Honesty & Tactility",
      icon: Layers,
      summary:
        "No imitation surfaces or synthetic veneers. We honor board-marked concrete, natural limestone, oiled walnut, and hand-patinated metal.",
      content: [
        "We reject modern synthetic cladding materials that deteriorate without dignity. A true building should grow more beautiful as decades of rain and sun imprint its skin with character.",
        "Our concrete recipes incorporate regional sand and gravel, linking the building color to its local soil.",
        "Joinery in our projects is celebrated with visible mortise-and-tenon joints, blackened steel rivets, and natural stone slabs cut directly from nearby quarries.",
      ],
      metric: "Zero Artificial Coatings",
    },
    {
      id: "context",
      word: "CONTEXT",
      tagline: "Regional Modernism in South Asia",
      icon: Sparkles,
      summary:
        "Every project emerges organically from its microclimate, regional craft tradition, and the historical geography of Pakistan.",
      content: [
        "Context is not mimicry of historic tropes. It is an intelligent understanding of how people have lived in harmony with seasonal extremes for centuries.",
        "From the mountain slopes of Murree to the historic plains of Lahore and the modernist grid of Islamabad, each geography demands an authentic tectonic response.",
        "We bridge ancestral passive cooling wisdom with contemporary structural engineering.",
      ],
      metric: "Context-Specific Footprint",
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
              Spatial Manifesto
            </span>
          </div>

          <h1 className="font-['EB_Garamond'] text-5xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.05]">
            Spatial Ideology
          </h1>
          <p className="font-['Manrope'] text-xs md:text-sm text-[#5f5a52] uppercase tracking-wider mt-2">
            The Four Pillars of Quiet Precision
          </p>
        </div>

        {/* Large Typography Interactive Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {pillars.map((p, idx) => {
            const Icon = p.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={p.id}
                onClick={() => setActiveTab(idx)}
                className={`p-6 border text-left transition-all ${
                  isActive
                    ? "bg-[#181818] text-[#f4f1eb] border-[#181818]"
                    : "bg-[#f0eee8] text-[#181818] border-[#d8d3c9] hover:border-[#181818]"
                }`}
              >
                <div className="flex justify-between items-center mb-3">
                  <span className={`text-xs font-mono font-bold ${isActive ? "text-[#c65d47]" : "text-[#5f5a52]"}`}>
                    0{idx + 1}
                  </span>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-['EB_Garamond'] text-2xl md:text-3xl">{p.word}</h3>
                <span className={`text-[10px] font-['Manrope'] uppercase tracking-wider block mt-1 ${isActive ? "text-[#d8d3c9]" : "text-[#5f5a52]"}`}>
                  {p.metric}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Principle Deep Dive */}
        <div className="bg-[#f0eee8] border border-[#d8d3c9] p-8 md:p-14 mb-20 animate-fade-in">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-['Manrope'] font-bold text-[#c65d47] uppercase tracking-[0.2em]">
                Principle 0{activeTab + 1}
              </span>
              <h2 className="font-['EB_Garamond'] text-4xl sm:text-5xl text-[#181818] leading-tight">
                {pillars[activeTab].word}
              </h2>
              <h3 className="font-['Manrope'] text-xs uppercase tracking-wider font-semibold text-[#5f5a52]">
                {pillars[activeTab].tagline}
              </h3>
              <div className="pt-4 border-t border-[#d8d3c9]">
                <p className="font-['EB_Garamond'] text-xl text-[#181818] italic">
                  "{pillars[activeTab].summary}"
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              {pillars[activeTab].content.map((paragraph, i) => (
                <p
                  key={i}
                  className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-6 border-t border-[#d8d3c9] flex items-center justify-between">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 font-['Manrope'] text-xs uppercase tracking-widest font-semibold text-[#181818] hover:text-[#c65d47]"
                >
                  <span>See projects applying {pillars[activeTab].word}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <span className="text-xs font-mono text-[#c65d47] font-bold">
                  {pillars[activeTab].metric}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Manifesto Quote */}
        <div className="border-t border-[#d8d3c9] pt-16 text-center max-w-3xl mx-auto space-y-6">
          <span className="text-[10px] font-['Manrope'] font-bold text-[#c65d47] uppercase tracking-[0.2em]">
            Practice Manifesto
          </span>
          <h3 className="font-['EB_Garamond'] text-3xl sm:text-4xl md:text-5xl text-[#181818] leading-tight">
            "A building should not scream for attention. It should stand with the quiet authority of an ancient mountain boulder and the structural precision of a mathematical equation."
          </h3>
          <p className="font-['Manrope'] text-xs text-[#5f5a52] uppercase tracking-wider">
            — MARK ASSOCIATES • Architectural & Structural Firm
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
