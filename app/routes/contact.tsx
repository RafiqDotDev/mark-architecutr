import { useState } from "react";
import type { Route } from "./+types/contact";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { Mail, Phone, MapPin, Clock, CheckCircle2, ArrowRight, Compass } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact & Inquiries | MARK ASSOCIATES (Architectural & Structural Firm)" },
    {
      name: "description",
      content:
        "Contact MARK ASSOCIATES in Sector F-11, Islamabad, Pakistan (+92 319 4757697) to commission architectural design, structural engineering, commercial plaza design, or interior projects.",
    },
  ];
}

export default function ContactPage() {
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    typology: "Architectural & Structural Design",
    scale: "1 Kanal (5,000 – 6,500 sq.ft)",
    timeline: "Next 3 – 6 Months",
    location: "Islamabad (Sector F-11 / F-7 / E-7)",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const typologies = [
    "Architectural & Structural Design",
    "Residential Villa Architecture (1 – 2 Kanal)",
    "Structural Engineering & Soil Analysis",
    "Commercial Plaza & Multi-Storey Building",
    "Farmhouse Estate Design",
    "Interior Architecture & Millwork",
    "Master Planning & Land Layout",
  ];

  const scales = [
    "10 Marla (approx. 3,500 sq.ft)",
    "1 Kanal (approx. 6,000 sq.ft)",
    "2 Kanal (approx. 10,000+ sq.ft)",
    "Farmhouse Estate (4+ Kanal)",
    "Commercial Plaza / Complex",
  ];

  const timelines = [
    "Immediate (Ready to Break Ground)",
    "Next 3 – 6 Months",
    "Planning / Architectural & Structural Drawings Phase",
    "Feasibility Study & Vetting",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 800);
  };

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
              Initiate a Commission
            </span>
          </div>

          <h1 className="font-['EB_Garamond'] text-5xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.05]">
            Contact & Inquiry
          </h1>
          <p className="font-['Manrope'] text-xs md:text-sm text-[#5f5a52] uppercase tracking-wider mt-2">
            MARK ASSOCIATES • Architectural & Structural Firm • Sector F-11, Islamabad, Pakistan
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left: Studio Details */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#f0eee8] p-8 border border-[#d8d3c9] space-y-6">
              <h3 className="font-['EB_Garamond'] text-3xl text-[#181818]">
                Islamabad Office
              </h3>
              <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
                Our main office and engineering design studio is located in Sector F-11, Islamabad. We welcome private clients, developers, and corporate collaborators by prior appointment.
              </p>

              <div className="space-y-4 font-['Manrope'] text-xs border-t border-[#d8d3c9] pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#c65d47] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#181818] block">Office Address</span>
                    <span className="text-[#5f5a52]">Street 4, Sector F-11, Islamabad, Pakistan</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#c65d47] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#181818] block">Direct Telephone / WhatsApp</span>
                    <a href="tel:+923194757697" className="text-[#181818] font-semibold hover:text-[#c65d47]">+92 319 4757697</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#c65d47] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#181818] block">Email Correspondence</span>
                    <a href="mailto:inquiry@markassociates.com" className="text-[#5f5a52] underline">inquiry@markassociates.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#c65d47] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[#181818] block">Office Hours</span>
                    <span className="text-[#5f5a52]">Monday – Saturday: 09:30 – 18:30 PKT</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-[#ebe8e2] border border-[#d8d3c9] space-y-2">
              <span className="text-[10px] font-['Manrope'] font-bold text-[#c65d47] uppercase tracking-widest block">
                Islamabad, Rawalpindi & Nationwide Commissions
              </span>
              <p className="font-['Manrope'] text-xs text-[#5f5a52] leading-relaxed">
                We handle turnkey architectural design, structural engineering vetting, CDA/RDA/DHA municipal approval drawings, 3D architectural elevation modeling, and on-site construction quality supervision across Islamabad, Rawalpindi, Murree, and Lahore.
              </p>
            </div>
          </div>

          {/* Right: Comprehensive Inquiry Form */}
          <div className="lg:col-span-8 bg-[#f0eee8] border border-[#d8d3c9] p-8 md:p-12">
            {submitted ? (
              <div className="text-center py-16 space-y-6 animate-fade-in">
                <div className="w-16 h-16 bg-[#c65d47]/10 text-[#c65d47] rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-['EB_Garamond'] text-4xl text-[#181818]">
                  Commission Brief Received
                </h3>
                <p className="font-['Manrope'] text-sm text-[#5f5a52] max-w-md mx-auto leading-relaxed">
                  Thank you, {formData.name}. Mark Associates has logged your {formData.typology} brief for {formData.location}. Our architectural and structural engineering team will review your project parameters and get in touch with you at {formData.phone || formData.email}.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 border border-[#181818] text-xs font-['Manrope'] uppercase tracking-widest font-semibold hover:bg-[#181818] hover:text-[#f4f1eb] transition-colors"
                  >
                    Submit Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 1. Typology */}
                <div>
                  <label className="block text-xs font-['Manrope'] font-bold text-[#181818] uppercase tracking-[0.15em] mb-3">
                    1. Commission Typology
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
                            : "bg-[#f4f1eb] text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 2. Scale */}
                <div>
                  <label className="block text-xs font-['Manrope'] font-bold text-[#181818] uppercase tracking-[0.15em] mb-3">
                    2. Approximate Plot / Built-Up Scale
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
                            : "bg-[#f4f1eb] text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Timeline */}
                <div>
                  <label className="block text-xs font-['Manrope'] font-bold text-[#181818] uppercase tracking-[0.15em] mb-3">
                    3. Target Timeline
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {timelines.map((tl) => (
                      <button
                        type="button"
                        key={tl}
                        onClick={() => setFormData({ ...formData, timeline: tl })}
                        className={`px-3.5 py-2 text-xs font-['Manrope'] uppercase tracking-wider font-semibold border transition-all ${
                          formData.timeline === tl
                            ? "bg-[#181818] text-[#f4f1eb] border-[#181818]"
                            : "bg-[#f4f1eb] text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818]"
                        }`}
                      >
                        {tl}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4. Contact Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#d8d3c9]">
                  <div>
                    <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Tariq Mehmood"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#f4f1eb] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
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
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#f4f1eb] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                      Phone Number / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 319 4757697"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#f4f1eb] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                      Plot Sector / City Location *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. F-11/2, F-7, E-7, Bahria, Chak Shahzad"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-[#f4f1eb] border border-[#d8d3c9] px-4 py-3 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                    />
                  </div>
                </div>

                {/* 5. Message */}
                <div>
                  <label className="block text-[10px] font-['Manrope'] font-bold text-[#5f5a52] uppercase tracking-wider mb-2">
                    Project Vision & Spatial Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your site dimensions, desired bedrooms, open courtyards, basement requirements, or aesthetic style..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#f4f1eb] border border-[#d8d3c9] p-4 text-xs font-['Manrope'] text-[#181818] focus:outline-none focus:border-[#181818]"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-4 border-t border-[#d8d3c9] flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="text-xs text-[#5f5a52] font-['Manrope']">
                    <span>Direct Call: </span>
                    <a href="tel:+923194757697" className="font-semibold text-[#181818] hover:text-[#c65d47]">+92 319 4757697</a>
                  </div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto px-10 py-4 bg-[#181818] text-[#f4f1eb] font-['Manrope'] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#c65d47] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>{loading ? "Transmitting Brief..." : "Submit Project Brief"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
