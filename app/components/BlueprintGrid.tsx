export function BlueprintGrid({ isActive }: { isActive: boolean }) {
  if (!isActive) return null;

  return (
    <div className="fixed inset-0 z-30 pointer-events-none blueprint-grid-active transition-opacity duration-500">
      {/* Drafting Guidelines & Dimensional Markers */}
      <div className="absolute top-24 left-4 text-[9px] font-mono text-[#c65d47] uppercase tracking-widest bg-[#f4f1eb]/80 px-2 py-1 border border-[#c65d47]/40 backdrop-blur-sm">
        CAD Grid Active • 32mm Modular Pitch • Elevation 0.00
      </div>

      <div className="absolute top-24 right-4 text-[9px] font-mono text-[#c65d47] uppercase tracking-widest bg-[#f4f1eb]/80 px-2 py-1 border border-[#c65d47]/40 backdrop-blur-sm">
        Axonometric Projection • Scale 1:100
      </div>

      <div className="absolute bottom-6 left-4 text-[9px] font-mono text-[#c65d47] uppercase tracking-widest bg-[#f4f1eb]/80 px-2 py-1 border border-[#c65d47]/40 backdrop-blur-sm">
        Orthogonal Baseline Alignment
      </div>
    </div>
  );
}
