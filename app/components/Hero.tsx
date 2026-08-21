import { useState, useEffect } from "react";
import { ArrowDown, CornerDownRight } from "lucide-react";

export function Hero() {
  const [coords, setCoords] = useState({ x: 33.6844, y: 73.0479 }); // Islamabad GPS
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setLocalTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
          timeZone: "Asia/Karachi",
        }) + " PKT"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xNorm = ((e.clientX - rect.left) / rect.width).toFixed(3);
    const yNorm = ((e.clientY - rect.top) / rect.height).toFixed(3);
    setCoords({ x: parseFloat(xNorm), y: parseFloat(yNorm) });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-[90vh] md:min-h-screen flex flex-col justify-between pt-32 sm:pt-36 md:pt-40 pb-8 sm:pb-12 px-4 sm:px-8 md:px-16 overflow-hidden"
    >
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.jpg"
          alt="Cinematic exterior view of Mark Associates contemporary concrete villa at dusk in Islamabad"
          className="w-full h-full object-cover brightness-[0.88] contrast-[1.05] scale-100 transition-transform duration-1000"
        />
        {/* Subtle architectural gradient for contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/25" />
      </div>

      {/* Top Meta Bar */}
      <div className="relative z-10 w-full flex flex-wrap justify-between items-center text-[#f4f1eb]/85 text-[10px] sm:text-[11px] font-['Manrope'] tracking-[0.15em] sm:tracking-[0.18em] uppercase border-b border-white/15 pb-3 sm:pb-4 gap-2">
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#c65d47] animate-pulse" />
          <span>Practice Established 2012</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-6 text-[9px] sm:text-[10px] text-[#f4f1eb]/70">
          <span>Islamabad: {localTime || "18:00 PKT"}</span>
          <span className="hidden md:inline">33.68° N / 73.04° E</span>
        </div>
      </div>

      {/* Hero Central Content */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-end my-auto py-8 sm:py-12">
        <div className="lg:col-span-8 text-[#f4f1eb]">
          <div className="overflow-hidden mb-2">
            <span className="inline-block font-['Manrope'] text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#c65d47] font-bold animate-reveal-up bg-black/40 px-2 py-0.5 backdrop-blur-sm">
              Architectural & Structural Firm
            </span>
          </div>

          <div className="overflow-hidden">
            <h1 className="font-['EB_Garamond'] text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[96px] leading-[0.98] tracking-tight font-normal text-[#f4f1eb] my-2 sm:my-3 animate-reveal-up">
              Quiet Precision
            </h1>
          </div>

          <div className="overflow-hidden mt-3 sm:mt-4">
            <p className="font-['Manrope'] text-xs sm:text-sm font-medium uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#f4f1eb]/95 animate-reveal-up">
              Architecture / Structural Engineering / Planning
            </p>
          </div>

          <div className="overflow-hidden mt-1 sm:mt-2">
            <p className="font-['Manrope'] text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#f4f1eb]/70 animate-reveal-up">
              MARK ASSOCIATES • Sector F-11, Islamabad, Pakistan
            </p>
          </div>
        </div>

        {/* Right Editorial Accent */}
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end justify-end text-[#f4f1eb] space-y-4">
          <div className="w-full sm:max-w-xs backdrop-blur-sm bg-black/35 p-4 border-l-2 border-[#c65d47] text-xs font-['Manrope'] text-[#f4f1eb]/90 leading-relaxed">
            <p>
              "Integrating architectural aesthetic purity with structural engineering rigor — creating spaces anchored in raw masonry, tectonic clarity, and enduring light."
            </p>
          </div>

          <a
            href="#projects"
            className="group inline-flex items-center gap-3 px-5 py-3 bg-[#f4f1eb] text-[#181818] text-xs uppercase font-['Manrope'] font-semibold tracking-widest hover:bg-[#c65d47] hover:text-[#f4f1eb] transition-all duration-300 w-full sm:w-auto justify-center"
          >
            <span>Explore Portfolio</span>
            <CornerDownRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 w-full flex justify-between items-end text-[#f4f1eb]/80 pt-4 sm:pt-6 border-t border-white/15">
        <div className="flex items-center gap-4 text-[9px] sm:text-[10px] font-['Manrope'] uppercase tracking-widest">
          <span>01 / 04 Selected</span>
          <span className="hidden sm:inline">Tectonic Design Lab</span>
        </div>

        <a
          href="#studio"
          className="flex flex-col items-center gap-2 group text-[#f4f1eb] hover:text-[#c65d47] transition-colors"
        >
          <span className="font-['Manrope'] text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-medium">
            Scroll
          </span>
          <div className="w-[1px] h-8 sm:h-10 bg-white/40 group-hover:bg-[#c65d47] relative overflow-hidden transition-colors">
            <div className="w-full h-1/2 bg-[#f4f1eb] animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
