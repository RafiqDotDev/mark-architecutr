import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Grid, Menu, X, ArrowUpRight, Compass, Phone } from "lucide-react";

interface HeaderProps {
  blueprintMode?: boolean;
  onToggleBlueprint?: () => void;
  onOpenIndex?: () => void;
}

export function Header({
  blueprintMode = false,
  onToggleBlueprint,
  onOpenIndex,
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [mobileMenuOpen]);

  const navItems = [
    { label: "Projects", path: "/projects" },
    { label: "Studio", path: "/studio" },
    { label: "Philosophy", path: "/philosophy" },
    { label: "Services", path: "/services" },
    { label: "Journal", path: "/journal" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ease-in-out ${
          isScrolled
            ? "bg-[#f4f1eb]/95 backdrop-blur-md py-4 sm:py-5 shadow-[0_4px_30px_rgba(0,0,0,0.03)]"
            : "bg-gradient-to-b from-[#f4f1eb]/95 via-[#f4f1eb]/80 to-transparent py-5 sm:py-7 md:py-8"
        }`}
      >
        <nav className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 md:px-12 w-full">
          {/* Brand Logo */}
          <Link
            to="/"
            className="group flex flex-col items-start font-['EB_Garamond'] tracking-widest text-[#181818] uppercase mr-4 sm:mr-8"
          >
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg md:text-xl font-semibold tracking-[0.18em] transition-opacity group-hover:opacity-70 whitespace-nowrap">
                MARK ASSOCIATES
              </span>
            </div>
            <span className="text-[8px] sm:text-[9px] font-['Manrope'] tracking-[0.22em] sm:tracking-[0.26em] text-[#c65d47] uppercase font-semibold mt-0.5">
              Architectural & Structural Firm
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-8 2xl:gap-12">
            {navItems.map((item) => {
              const isActive =
                location.pathname === item.path ||
                (item.path !== "/" && location.pathname.startsWith(item.path));
              return (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`font-['Manrope'] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 relative py-1.5 px-1 ${
                    isActive
                      ? "text-[#181818]"
                      : "text-[#5f5a52] hover:text-[#181818]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#181818] animate-fade-in" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Tools for Tablets & Desktops */}
          <div className="hidden md:flex items-center gap-2.5 sm:gap-3 xl:gap-4">
            {/* Blueprint Grid Toggle */}
            {onToggleBlueprint && (
              <button
                onClick={onToggleBlueprint}
                title={blueprintMode ? "Disable Blueprint Grid" : "Enable Blueprint Grid"}
                className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] font-['Manrope'] font-medium uppercase tracking-[0.12em] border transition-all duration-300 ${
                  blueprintMode
                    ? "bg-[#c65d47] text-[#f4f1eb] border-[#c65d47]"
                    : "bg-transparent text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818] hover:text-[#181818]"
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>{blueprintMode ? "Grid On" : "Grid"}</span>
              </button>
            )}

            {/* Archive Index Button */}
            {onOpenIndex ? (
              <button
                onClick={onOpenIndex}
                className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] font-['Manrope'] font-medium uppercase tracking-[0.12em] text-[#181818] border border-[#d8d3c9] hover:border-[#181818] transition-all duration-300"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Archive</span>
              </button>
            ) : (
              <Link
                to="/projects"
                className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[10px] sm:text-[11px] font-['Manrope'] font-medium uppercase tracking-[0.12em] text-[#181818] border border-[#d8d3c9] hover:border-[#181818] transition-all duration-300"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Archive</span>
              </Link>
            )}

            {/* Start Project CTA */}
            <Link
              to="/contact"
              className="px-4 py-2 sm:px-5 sm:py-2.5 bg-[#181818] text-[#f4f1eb] font-['Manrope'] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#c65d47] transition-colors duration-300 flex items-center gap-1.5"
            >
              <span>Inquire</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            {/* Tablet Menu Toggle (for screens between md and xl) */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden p-2 border border-[#d8d3c9] text-[#181818] hover:border-[#181818] transition-colors ml-1"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Menu Button for screens < md */}
          <div className="flex md:hidden items-center gap-2">
            {onToggleBlueprint && (
              <button
                onClick={onToggleBlueprint}
                className={`p-2 border transition-colors ${
                  blueprintMode ? "bg-[#c65d47] text-white border-[#c65d47]" : "border-[#d8d3c9] text-[#181818]"
                }`}
                aria-label="Toggle Blueprint Grid"
              >
                <Grid className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 border border-[#d8d3c9] text-[#181818] hover:border-[#181818] transition-colors"
              aria-label="Toggle Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile & Tablet Fullscreen Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#f4f1eb] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto animate-fade-in">
          {/* Top Bar with Close */}
          <div className="flex justify-between items-center pb-6 border-b border-[#d8d3c9]">
            <div className="flex flex-col">
              <span className="font-['EB_Garamond'] text-lg sm:text-xl text-[#181818] tracking-widest uppercase font-medium">
                MARK ASSOCIATES
              </span>
              <span className="text-[9px] font-['Manrope'] text-[#c65d47] uppercase tracking-widest font-bold">
                Architectural & Structural Firm
              </span>
            </div>

            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 border border-[#181818] text-[#181818] hover:bg-[#181818] hover:text-[#f4f1eb] transition-colors"
              aria-label="Close menu"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col space-y-4 sm:space-y-6 my-auto py-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="font-['EB_Garamond'] text-3xl sm:text-4xl md:text-5xl text-[#181818] hover:text-[#c65d47] transition-colors flex items-center justify-between group"
              >
                <span className="group-hover:translate-x-2 transition-transform">{item.label}</span>
                {location.pathname === item.path ? (
                  <span className="text-xs font-['Manrope'] uppercase text-[#c65d47] font-semibold tracking-widest">Active</span>
                ) : (
                  <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 text-[#c65d47] transition-opacity" />
                )}
              </Link>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="pt-6 border-t border-[#d8d3c9] space-y-4">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full py-4 bg-[#181818] text-[#f4f1eb] text-center font-['Manrope'] text-xs font-semibold uppercase tracking-widest hover:bg-[#c65d47] transition-colors"
            >
              Initiate Project Consultation
            </Link>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-[#5f5a52] font-['Manrope'] gap-2">
              <span>Street 4, Sector F-11, Islamabad, Pakistan</span>
              <a href="tel:+923194757697" className="font-semibold text-[#181818] flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#c65d47]" /> +92 319 4757697
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
