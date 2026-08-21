import { useState } from "react";
import { X, Search, Filter, ArrowUpRight, Check } from "lucide-react";
import { ARCHIVE_PROJECTS, type Project } from "../data/projects";

interface ProjectIndexModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

export function ProjectIndexModal({
  isOpen,
  onClose,
  onSelectProject,
}: ProjectIndexModalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"year-desc" | "year-asc" | "title">("year-desc");

  if (!isOpen) return null;

  const categories = ["All", "Residential", "Cultural", "Commercial", "Workspace"];

  const filteredProjects = ARCHIVE_PROJECTS.filter((p) => {
    const matchesCategory =
      selectedCategory === "All" || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === "year-desc") return parseInt(b.year) - parseInt(a.year);
    if (sortBy === "year-asc") return parseInt(a.year) - parseInt(b.year);
    return a.title.localeCompare(b.title);
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="bg-[#f4f1eb] text-[#181818] w-full max-w-5xl max-h-[92vh] overflow-hidden border border-[#d8d3c9] shadow-2xl flex flex-col">
        
        {/* Header */}
        <div className="px-6 md:px-8 py-6 border-b border-[#d8d3c9] bg-[#ebe8e2] flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#c65d47]" />
              <span className="text-[10px] font-['Manrope'] font-bold text-[#c65d47] uppercase tracking-[0.2em]">
                Complete Architectural Index
              </span>
            </div>
            <h2 className="font-['EB_Garamond'] text-2xl md:text-3xl text-[#181818] mt-1">
              Project Archive Catalog
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-[#d8d3c9] hover:border-[#181818] text-[#181818] transition-colors"
            aria-label="Close archive index"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="p-6 border-b border-[#d8d3c9] bg-[#f0eee8] flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5f5a52]" />
            <input
              type="text"
              placeholder="Search by project name, code or city..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#f4f1eb] border border-[#d8d3c9] pl-9 pr-4 py-2 text-xs font-['Manrope'] text-[#181818] placeholder:text-[#5f5a52] focus:outline-none focus:border-[#181818]"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 text-[11px] font-['Manrope'] uppercase tracking-wider font-semibold border transition-colors ${
                  selectedCategory === cat
                    ? "bg-[#181818] text-[#f4f1eb] border-[#181818]"
                    : "bg-transparent text-[#5f5a52] border-[#d8d3c9] hover:border-[#181818] hover:text-[#181818]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Table */}
        <div className="flex-1 overflow-y-auto p-6">
          <table className="w-full text-left font-['Manrope'] border-collapse">
            <thead>
              <tr className="border-b border-[#d8d3c9] text-[10px] uppercase font-bold tracking-[0.15em] text-[#5f5a52]">
                <th className="py-3 px-2">Ref Code</th>
                <th className="py-3 px-2">Project Name</th>
                <th className="py-3 px-2 hidden sm:table-cell">Typology</th>
                <th className="py-3 px-2 hidden md:table-cell">Location</th>
                <th className="py-3 px-2">Year</th>
                <th className="py-3 px-2 hidden lg:table-cell">Scale</th>
                <th className="py-3 px-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8d3c9]/60 text-xs">
              {filteredProjects.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-[#5f5a52]">
                    No matching projects found in archive.
                  </td>
                </tr>
              ) : (
                filteredProjects.map((proj) => (
                  <tr
                    key={proj.id}
                    onClick={() => {
                      onClose();
                      onSelectProject(proj);
                    }}
                    className="hover:bg-[#f0eee8] cursor-pointer group transition-colors"
                  >
                    <td className="py-3.5 px-2 font-mono text-[11px] text-[#c65d47] font-semibold">
                      {proj.code}
                    </td>
                    <td className="py-3.5 px-2 font-medium text-[#181818] group-hover:text-[#c65d47] transition-colors">
                      {proj.title}
                    </td>
                    <td className="py-3.5 px-2 text-[#5f5a52] hidden sm:table-cell">
                      {proj.category}
                    </td>
                    <td className="py-3.5 px-2 text-[#5f5a52] hidden md:table-cell">
                      {proj.location}
                    </td>
                    <td className="py-3.5 px-2 font-medium text-[#181818]">
                      {proj.year}
                    </td>
                    <td className="py-3.5 px-2 text-[#5f5a52] hidden lg:table-cell">
                      {proj.area}
                    </td>
                    <td className="py-3.5 px-2 text-right">
                      <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-wider font-semibold text-[#181818] group-hover:text-[#c65d47]">
                        <span>Dossier</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 md:px-8 py-4 border-t border-[#d8d3c9] bg-[#ebe8e2] flex justify-between items-center text-xs text-[#5f5a52] font-['Manrope']">
          <span>Showing {filteredProjects.length} Architectural Works</span>
          <button
            onClick={onClose}
            className="px-5 py-1.5 border border-[#181818] text-[#181818] uppercase tracking-wider text-[11px] font-semibold hover:bg-[#181818] hover:text-[#f4f1eb] transition-colors"
          >
            Close Index
          </button>
        </div>

      </div>
    </div>
  );
}
