import { useState } from "react";
import { Send, CheckCircle2, ArrowRight, Sparkles, MapPin, Mail, Phone, Clock } from "lucide-react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    typology: "Architectural & Structural Design",
    scale: "1 Kanal (approx. 6,000 sq.ft)",
    timeline: "Ready within 3 – 6 months",
    location: "Islamabad (Sector F-11 / F-7 / E-7)",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const typologies = [
    "Architectural & Structural Design",
    "Residential Architecture (1 – 2 Kanal)",
    "Structural Engineering & Analysis",
    "Commercial Plaza / Multi-Storey",
    "Farmhouse Estate Design",
    "Interior Architecture",
  ];

  const scales = [
    "10 Marla (approx. 3,500 sq.ft)",
    "1 Kanal (approx. 6,000 sq.ft)",
    "2 Kanal (approx. 10,000+ sq.ft)",
    "Farmhouse Estate (4+ Kanal)",
    "Commercial Plaza / Complex",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setLoading(false);
    }, 800);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 md:px-16 bg-[#f6f3ed] border-t border-[#d8d3c9] relative"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47]" />
            <h2 className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              04 / Start a Project
            </h2>
          </div>

          <h3 className="font-['EB_Garamond'] text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-[#181818] mb-4 max-w-3xl leading-[1.1]">
            Planning a new build?<br />
            Consult Mark Associates.
          </h3>

          <p className="font-['Manrope'] text-sm md:text-base text-[#5f5a52] max-w-xl">
            We collaborate with residential clients, developers, and commercial investors across Islamabad, Rawalpindi, and overseas who demand architectural finesse and rock-solid structural engineering.
          </p>
        </div>

        {/* Interactive Inquiry Form */}
        <div className="bg-[#f4f1eb] border border-[#d8d3c9] p-6 sm:p-10 md:p-12 shadow-sm">
          {submitted ? (
            <div className="text-center py-12 space-y-4 animate-fade-in">
              <div className="w-16 h-16 bg-[#c65d47]/10 text-[#c65d47] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-['EB_Garamond'] text-3xl md:text-4xl text-[#181818]">
                Inquiry Received
              </h4>
              <p className="font-['Manrope'] text-sm text-[#5f5a52] max-w-md mx-auto leading-relaxed">
                Thank you, {formData.name || "friend"}. Mark Associates has logged your {formData.typology} inquiry for {formData.location}. Our architectural and structural team will review the requirements and contact you directly.
              </p>
              <div className="pt-4">
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 border border-[#181818] text-xs font-['Manrope'] uppercase tracking-widest font-semibold hover:bg-[#181818] hover:text-[#f4f1eb] transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Step 1: Typology */}
              <div>
                <label className="block text-[11px] font-['Manrope'] font-bold text-[#181818] uppercase tracking-[0.18em] mb-3">
                  1. Select Commission Typology
                </label>
                <div className="flex flex-wrap gap-2">
                  {typologies.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setFormData({ ...formData, typology: t })}
                      className={`px-4 py-2 text-xs font-['Manrope'] uppercase tracking-wider font-semibold border transition-all ${
                        formData.typology === t
                          ? "bg-[#181818] text-[#f4f1eb] border-[#181818]"
                          : "bg-[#f0eee8] text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818]"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Scale */}
              <div>
                <label className="block text-[11px] font-['Manrope'] font-bold text-[#181818] uppercase tracking-[0.18em] mb-3">
                  2. Approximate Plot / Built Area Scale
                </label>
                <div className="flex flex-wrap gap-2">
                  {scales.map((s) => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setFormData({ ...formData, scale: s })}
                      className={`px-3.5 py-2 text-xs font-['Manrope'] uppercase tracking-wider font-semibold border transition-all ${
                        formData.scale === s
                          ? "bg-[#c65d47] text-[#f4f1eb] border-[#c65d47]"
                          : "bg-[#f0eee8] text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Location & Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                    Project Sector / Location *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sector F-11, F-7, E-7, Chak Shahzad, Murree"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="w-full bg-[#f0eee8] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                    Target Timeline
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Immediate / Next 3 – 6 Months / Conceptual"
                    value={formData.timeline}
                    onChange={(e) =>
                      setFormData({ ...formData, timeline: e.target.value })
                    }
                    className="w-full bg-[#f0eee8] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>
              </div>

              {/* Step 4: Contact info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-[#d8d3c9]">
                <div>
                  <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#f0eee8] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[#f0eee8] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+92 319 4757697"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full bg-[#f0eee8] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                  Project Vision & Spatial Requirements
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your site context, aesthetic goals, or specific programmatic requirements..."
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-[#f0eee8] border border-[#d8d3c9] p-4 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                />
              </div>

              {/* Submit Button */}
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-[#d8d3c9]">
                <div className="flex flex-wrap items-center gap-4 text-xs text-[#5f5a52] font-['Manrope']">
                  <span className="flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5 text-[#c65d47]" /> +92 319 4757697
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#c65d47]" /> Sector F-11, Islamabad
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-4 bg-[#181818] text-[#f4f1eb] font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#c65d47] transition-colors duration-300 flex items-center justify-center gap-2"
                >
                  <span>{loading ? "Sending..." : "Submit Project Inquiry"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
