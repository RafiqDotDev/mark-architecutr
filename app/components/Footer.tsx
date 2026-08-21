import { useState } from "react";
import { Link } from "react-router";
import { ArrowUp, MapPin, Mail, Phone } from "lucide-react";

export function Footer({ onOpenIndex }: { onOpenIndex?: () => void }) {
  const [activeModal, setActiveModal] = useState<"privacy" | null>(null);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <footer className="bg-[#f4f1eb] border-t border-[#d8d3c9]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 px-4 sm:px-6 md:px-12 py-12 sm:py-16 w-full">
          
          {/* Brand & Copyright */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <Link to="/" className="inline-block">
                <h4 className="font-['EB_Garamond'] text-xl sm:text-2xl md:text-3xl text-[#181818] tracking-widest uppercase hover:opacity-80 transition-opacity">
                  MARK ASSOCIATES
                </h4>
                <span className="text-[10px] font-['Manrope'] tracking-[0.2em] text-[#c65d47] font-semibold uppercase block mt-1">
                  Architectural & Structural Firm
                </span>
              </Link>
              <p className="font-['Manrope'] text-xs text-[#5f5a52] mt-2 max-w-sm leading-relaxed">
                Quiet precision and tectonic rigor in architectural design, structural engineering, interior environments, and master planning.
              </p>
            </div>

            <div className="text-xs text-[#5f5a52] font-['Manrope'] pt-2 sm:pt-4">
              <p>© {new Date().getFullYear()} MARK ASSOCIATES. All Rights Reserved.</p>
              <p className="text-[11px] text-[#5f5a52]/80 mt-1">
                Architectural & Structural Firm registered under PCATP, PEC & IAP in Islamabad, Pakistan.
              </p>
            </div>
          </div>

          {/* Links & Information */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-6 sm:space-y-8">
            <div className="flex flex-wrap gap-x-6 sm:gap-x-10 gap-y-3 sm:gap-y-4 md:justify-end items-start font-['Manrope'] text-xs font-semibold uppercase tracking-wider">
              <Link
                to="/studio"
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Firm Profile
              </Link>
              <Link
                to="/projects"
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Selected Works
              </Link>
              <Link
                to="/philosophy"
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Design Ideology
              </Link>
              <Link
                to="/services"
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Capabilities
              </Link>
              <Link
                to="/journal"
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Journal
              </Link>
              <Link
                to="/contact"
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Inquire
              </Link>
              <button
                onClick={() => setActiveModal("privacy")}
                className="text-[#5f5a52] hover:text-[#181818] underline decoration-1 underline-offset-4 transition-colors py-1"
              >
                Legal
              </button>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pt-4 sm:pt-6 border-t border-[#d8d3c9]/60">
              <div className="font-['Manrope'] text-xs text-[#5f5a52] space-y-1">
                <p>Main Office: Street 4, Sector F-11, Islamabad, Pakistan</p>
                <p>
                  Telephone:{" "}
                  <a href="tel:+923194757697" className="text-[#181818] font-medium hover:underline">
                    +92 319 4757697
                  </a>{" "}
                  • Email: inquiry@markassociates.com
                </p>
              </div>

              <button
                onClick={scrollToTop}
                className="flex items-center gap-2 px-3.5 py-2 border border-[#d8d3c9] text-xs font-['Manrope'] uppercase tracking-widest text-[#181818] hover:bg-[#181818] hover:text-[#f4f1eb] transition-all self-stretch sm:self-auto justify-center"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </footer>

      {/* Privacy Modal */}
      {activeModal === "privacy" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#f4f1eb] text-[#181818] w-full max-w-2xl p-6 sm:p-8 border border-[#d8d3c9] shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-[#d8d3c9] pb-4">
              <h3 className="font-['EB_Garamond'] text-2xl sm:text-3xl uppercase tracking-wider text-[#181818]">
                Legal & Design Rights
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-xs uppercase font-['Manrope'] font-bold border border-[#181818] px-3 py-1 hover:bg-[#181818] hover:text-[#f4f1eb]"
              >
                Close
              </button>
            </div>

            <div className="space-y-3 font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
              <p>All architectural drawings, structural calculations, photographs, 3D renderings, and written monographs presented on this platform are the intellectual property of MARK ASSOCIATES (Architectural & Structural Firm).</p>
              <p>Photography by architectural partners and our media documentation team in Islamabad. Reproduction without explicit written firm authorization is strictly prohibited.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
