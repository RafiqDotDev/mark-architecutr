import { useState } from "react";
import { Sparkles, Sun, Layers, Compass } from "lucide-react";

export function PhilosophySection() {
  const [activeWord, setActiveWord] = useState<number | null>(null);

  const principles = [
    {
      word: "SPACE",
      subtitle: "The Void as Primary Anchor",
      description:
        "We do not build walls to enclose rooms; we orchestrate voids to invite freedom of motion, contemplation, and atmospheric breathing space.",
      stat: "1:1 Void-to-Mass Ratio",
      icon: Compass,
    },
    {
      word: "LIGHT",
      subtitle: "Ephemeral Choreography",
      description:
        "Sunlight is our rawest material. Through zenithal skylights and deep embrasures, we animate monolithic concrete with ever-evolving shadow geometry.",
      stat: "Passive Solar Tuning",
      icon: Sun,
    },
    {
      word: "MATERIAL",
      subtitle: "Geological Honesty",
      description:
        "No imitation surfaces or synthetic veneers. We honor board-marked concrete, natural limestone, oiled walnut, and hand-patinated metal in their purest forms.",
      stat: "100% Tactile Authenticity",
      icon: Layers,
    },
    {
      word: "CONTEXT",
      subtitle: "Topographical Belonging",
      description:
        "Every project emerges organically from its microclimate, regional craft tradition, and the historical geography of Pakistan's diverse landscape.",
      stat: "Regional Modernism",
      icon: Sparkles,
    },
  ];

  return (
    <section
      id="philosophy"
      className="py-16 sm:py-24 md:py-36 px-4 sm:px-8 md:px-16 bg-[#f4f1eb] border-t border-[#d8d3c9] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 sm:mb-16 pb-4 border-b border-[#d8d3c9]/60 gap-2">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47]" />
            <span className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              Spatial Ideology
            </span>
          </div>
          <span className="font-['Manrope'] text-[11px] sm:text-xs uppercase tracking-wider text-[#5f5a52]">
            Interactive Ideology Exploration
          </span>
        </div>

        {/* Large Typographic Interactive Display */}
        <div className="w-full flex flex-col items-center justify-center text-center space-y-2 sm:space-y-4 md:space-y-6 select-none">
          {principles.map((item, idx) => {
            const isHovered = activeWord === idx;
            return (
              <div
                key={item.word}
                onMouseEnter={() => setActiveWord(idx)}
                onMouseLeave={() => setActiveWord(null)}
                onClick={() => setActiveWord(isHovered ? null : idx)}
                className="w-full relative group cursor-pointer py-1 sm:py-2 transition-all duration-300"
              >
                <h2
                  className={`font-['EB_Garamond'] text-4xl sm:text-6xl md:text-7xl lg:text-[100px] xl:text-[120px] leading-[0.95] tracking-tighter transition-all duration-500 uppercase ${
                    isHovered
                      ? "text-[#181818] italic scale-[1.02] tracking-normal"
                      : "text-[#181818]/30 hover:text-[#181818]"
                  }`}
                >
                  {item.word}
                </h2>

                {/* Interactive Tooltip Card */}
                {isHovered && (
                  <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-4 z-30 w-11/12 sm:w-full max-w-md bg-[#181818] text-[#f4f1eb] p-5 sm:p-6 border border-[#c65d47] shadow-2xl animate-fade-in text-left">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-['Manrope'] uppercase font-bold tracking-widest text-[#c65d47]">
                        Principle 0{idx + 1}
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-['Manrope'] text-[#d8d3c9]">
                        {item.stat}
                      </span>
                    </div>
                    <h4 className="font-['EB_Garamond'] text-xl sm:text-2xl text-[#f4f1eb] mb-1">
                      {item.subtitle}
                    </h4>
                    <p className="font-['Manrope'] text-xs text-[#d8d3c9] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom Principle Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-12 sm:mt-16 pt-8 sm:pt-12 border-t border-[#d8d3c9]">
          {principles.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.word}
                className="p-5 sm:p-6 bg-[#f0eee8] border border-[#d8d3c9] hover:border-[#181818] transition-colors group"
              >
                <div className="flex justify-between items-center mb-3 sm:mb-4">
                  <span className="font-mono text-xs text-[#c65d47] font-bold">0{idx + 1}</span>
                  <Icon className="w-4 h-4 text-[#5f5a52] group-hover:text-[#181818] transition-colors" />
                </div>
                <h3 className="font-['EB_Garamond'] text-xl sm:text-2xl text-[#181818] mb-1 sm:mb-2">{item.word}</h3>
                <h4 className="font-['Manrope'] text-xs font-semibold text-[#181818] mb-2">{item.subtitle}</h4>
                <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
