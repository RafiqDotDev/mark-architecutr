import { useState } from "react";
import { Link } from "react-router";
import type { Route } from "./+types/projects";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { BlueprintGrid } from "../components/BlueprintGrid";
import { ARCHIVE_PROJECTS, type Project } from "../data/projects";
import { Search, Grid as GridIcon, List, ArrowUpRight, Compass, ArrowRight } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Selected Works & Archive | MARK ASSOCIATES" },
    {
      name: "description",
      content:
        "Comprehensive archive of built residential villas, structural engineering landmarks, cultural centers, and commercial works by MARK ASSOCIATES (Architectural & Structural Firm).",
    },
  ];
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [blueprintMode, setBlueprintMode] = useState(false);

  const categories = ["All", "Residential", "Cultural", "Commercial", "Workspace"];

  const filtered = ARCHIVE_PROJECTS.filter((p) => {
    const matchesCat = filter === "All" || p.category === filter;
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.location.toLowerCase().includes(search.toLowerCase()) ||
      p.code.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#f4f1eb] text-[#181818] relative">
      <BlueprintGrid isActive={blueprintMode} />

      <Header
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode(!blueprintMode)}
      />

      <main className="pt-36 md:pt-44 pb-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="border-b border-[#d8d3c9] pb-8 mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#c65d47]" />
            <span className="font-['Manrope'] text-xs font-semibold text-[#c65d47] uppercase tracking-[0.2em]">
              Architectural Works Index
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="font-['EB_Garamond'] text-5xl sm:text-6xl md:text-7xl text-[#181818] font-normal leading-[1.05]">
                Selected Works
              </h1>
              <p className="font-['Manrope'] text-xs md:text-sm text-[#5f5a52] uppercase tracking-wider mt-2">
                Documenting 14+ Years of Tectonic Practice in Pakistan & Abroad
              </p>
            </div>

            {/* View Mode & Count */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-['Manrope'] text-[#5f5a52] font-semibold">
                {filtered.length} Works Cataloged
              </span>
              <div className="flex border border-[#d8d3c9] p-0.5 bg-[#f0eee8]">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-1.5 transition-colors ${
                    viewMode === "grid" ? "bg-[#181818] text-[#f4f1eb]" : "text-[#5f5a52]"
                  }`}
                  aria-label="Grid view"
                >
                  <GridIcon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("table")}
                  className={`p-1.5 transition-colors ${
                    viewMode === "table" ? "bg-[#181818] text-[#f4f1eb]" : "text-[#5f5a52]"
                  }`}
                  aria-label="Table view"
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-12 pb-6 border-b border-[#d8d3c9]/60">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-1.5 text-xs font-['Manrope'] uppercase tracking-wider font-semibold border transition-all ${
                  filter === cat
                    ? "bg-[#181818] text-[#f4f1eb] border-[#181818]"
                    : "bg-[#f0eee8] text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818] hover:text-[#181818]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5f5a52]" />
            <input
              type="text"
              placeholder="Search works by name, code, city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#f0eee8] border border-[#d8d3c9] pl-9 pr-4 py-2 text-xs font-['Manrope'] text-[#181818] placeholder:text-[#5f5a52] focus:outline-none focus:border-[#181818]"
            />
          </div>
        </div>

        {/* View Mode 1: Grid */}
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((proj) => (
              <Link
                key={proj.id}
                to={`/projects/${proj.id}`}
                className="group flex flex-col bg-[#f0eee8] border border-[#d8d3c9] overflow-hidden hover:border-[#181818] transition-all"
              >
                {/* Card Image */}
                <div className="relative aspect-[4/3] bg-[#181818] overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover img-zoom group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 bg-[#f4f1eb]/90 px-2.5 py-1 text-[10px] font-['Manrope'] font-bold uppercase tracking-widest text-[#181818]">
                    {proj.code}
                  </div>
                  <div className="absolute top-3 right-3 bg-[#181818]/80 text-[#f4f1eb] px-2 py-0.5 text-[10px] font-['Manrope'] uppercase tracking-wider">
                    {proj.year}
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[10px] font-['Manrope'] font-bold text-[#c65d47] uppercase tracking-[0.18em] block mb-1">
                      {proj.category} • {proj.location}
                    </span>
                    <h3 className="font-['EB_Garamond'] text-2xl text-[#181818] group-hover:text-[#c65d47] transition-colors">
                      {proj.title}
                    </h3>
                    <p className="font-['Manrope'] text-xs text-[#5f5a52] line-clamp-2 mt-2 leading-relaxed">
                      {proj.summary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#d8d3c9]/60 flex justify-between items-center text-xs font-['Manrope']">
                    <span className="text-[#5f5a52]">{proj.area}</span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#181818] group-hover:text-[#c65d47] uppercase tracking-wider text-[11px]">
                      <span>View Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* View Mode 2: Table */
          <div className="bg-[#f0eee8] border border-[#d8d3c9] overflow-x-auto">
            <table className="w-full min-w-[650px] text-left font-['Manrope'] border-collapse">
              <thead>
                <tr className="border-b border-[#d8d3c9] text-[10px] uppercase font-bold tracking-[0.15em] text-[#5f5a52] bg-[#ebe8e2]">
                  <th className="py-3.5 px-4">Code</th>
                  <th className="py-3.5 px-4">Project Name</th>
                  <th className="py-3.5 px-4">Typology</th>
                  <th className="py-3.5 px-4">Location</th>
                  <th className="py-3.5 px-4">Year</th>
                  <th className="py-3.5 px-4">Area</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d8d3c9] text-xs">
                {filtered.map((proj) => (
                  <tr
                    key={proj.id}
                    className="hover:bg-[#f4f1eb] transition-colors group cursor-pointer"
                  >
                    <td className="py-4 px-4 font-mono font-bold text-[#c65d47]">
                      {proj.code}
                    </td>
                    <td className="py-4 px-4 font-medium text-[#181818]">
                      <Link
                        to={`/projects/${proj.id}`}
                        className="hover:text-[#c65d47] transition-colors"
                      >
                        {proj.title}
                      </Link>
                    </td>
                    <td className="py-4 px-4 text-[#5f5a52]">{proj.category}</td>
                    <td className="py-4 px-4 text-[#5f5a52]">{proj.location}</td>
                    <td className="py-4 px-4 font-medium text-[#181818]">{proj.year}</td>
                    <td className="py-4 px-4 text-[#5f5a52]">{proj.area}</td>
                    <td className="py-4 px-4 text-right">
                      <Link
                        to={`/projects/${proj.id}`}
                        className="inline-flex items-center gap-1 font-semibold text-[11px] uppercase tracking-wider text-[#181818] hover:text-[#c65d47]"
                      >
                        <span>Open</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
