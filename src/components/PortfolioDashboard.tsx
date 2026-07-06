import React, { useState } from "react";
import { Project } from "../types";
import { Plus, Trash, ExternalLink, Github, Sparkles } from "lucide-react";

interface PortfolioDashboardProps {
  projects: Project[];
  onAddProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onProjectClick?: (slug: string) => void;
}

const getProjectSlug = (url?: string) => {
  if (!url) return null;
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] || null;
};

export default function PortfolioDashboard({
  projects,
  onAddProject,
  onDeleteProject,
  onProjectClick,
}: PortfolioDashboardProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techInput, setTechInput] = useState("");
  const [url, setUrl] = useState("");
  const [github, setGithub] = useState("");
  const [featured, setFeatured] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const newProject: Project = {
      id: crypto.randomUUID(),
      title,
      description,
      tech: techInput
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t.length > 0),
      url: url.trim() || undefined,
      github: github.trim() || undefined,
      featured,
      date: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }),
    };

    onAddProject(newProject);
    setTitle("");
    setDescription("");
    setTechInput("");
    setUrl("");
    setGithub("");
    setFeatured(false);
    setShowAddForm(false);
  };

  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {/* Intro section */}
      <div className="space-y-3">
        <h2 className="font-serif text-2xl font-medium text-charcoal">Project Portfolio</h2>
        <p className="text-sm text-charcoal/60 leading-relaxed">
          Crafting tools, digital spaces, and lightweight frameworks. Focus is placed on extreme simplicity, fast execution, and tactile interaction.
        </p>
      </div>

      {/* Featured Projects section */}
      {featuredProjects.length > 0 && (
        <div className="space-y-6 pt-4 border-t border-charcoal/10">
          <div className="flex items-baseline justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-charcoal/50" /> Selected Works
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {featuredProjects.map((project) => {
              const slug = getProjectSlug(project.url);
              return (
                <div
                  key={project.id}
                  className="group relative flex flex-col justify-between p-5 rounded border border-charcoal/10 hover:border-charcoal/30 bg-charcoal/[0.01] hover:bg-transparent transition-all duration-200"
                >
                  <div className="space-y-4">
                    {project.image && (
                      <div
                        onClick={() => slug ? onProjectClick?.(slug) : null}
                        className="w-full aspect-[16/10] rounded overflow-hidden border border-charcoal/10 bg-charcoal/[0.02] cursor-pointer hover:border-charcoal/30 transition-all"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      </div>
                    )}

                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3
                          onClick={() => slug ? onProjectClick?.(slug) : null}
                          className={`font-serif text-base font-medium text-charcoal ${slug ? "cursor-pointer hover:underline" : ""}`}
                        >
                          {project.title}
                        </h3>
                        <span className="font-mono text-[10px] text-charcoal/40 whitespace-nowrap">
                          {project.date}
                        </span>
                      </div>
                      <p className="text-sm text-charcoal/70 leading-relaxed font-sans">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col gap-3">
                    {project.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[9px] text-charcoal/50 bg-charcoal/5 px-1.5 py-0.5 rounded"
                          >
                            {t.toLowerCase()}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center gap-3 pt-1">
                      {slug && (
                        <button
                          onClick={() => onProjectClick?.(slug)}
                          className="font-mono text-[10px] text-charcoal/60 hover:text-charcoal flex items-center gap-1 transition-colors underline underline-offset-2 decoration-charcoal/20 cursor-pointer"
                        >
                          view case study
                        </button>
                      )}
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[10px] text-charcoal/40 hover:text-charcoal flex items-center gap-1 transition-colors underline underline-offset-2 decoration-charcoal/20"
                        >
                          <ExternalLink className="w-3 h-3" /> live
                        </a>
                      )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-[10px] text-charcoal/60 hover:text-charcoal flex items-center gap-1 transition-colors underline underline-offset-2 decoration-charcoal/20"
                      >
                        <Github className="w-3 h-3" /> source
                      </a>
                    )}

                    <button
                      onClick={() => onDeleteProject(project.id)}
                      className="font-mono text-[10px] text-red-500 hover:text-red-700 transition-all opacity-0 group-hover:opacity-100 ml-auto cursor-pointer"
                      title="Delete project"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      )}

      {/* Other Projects list (Tania / Paco Style Minimalist List) */}
      <div className="space-y-6 pt-6 border-t border-charcoal/10">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40">
            Archived & Experimental
          </span>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="font-mono text-xs text-charcoal/50 hover:text-charcoal underline underline-offset-4 decoration-charcoal/20 transition-all cursor-pointer flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> add project
          </button>
        </div>

        {/* Dynamic creation form */}
        {showAddForm && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-5 rounded border border-charcoal/20 bg-charcoal/[0.02]"
          >
            <h4 className="font-serif text-sm font-medium text-charcoal">Create Project Entry</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                  Project Name
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Minimal CSS Parser"
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                  Technologies (comma-separated)
                </label>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="e.g. TypeScript, Rust, WASM"
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                Brief Description
              </label>
              <input
                type="text"
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Core logic, performance goals, or design philosophies..."
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                  Live URL (Optional)
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                  GitHub URL (Optional)
                </label>
                <input
                  type="url"
                  value={github}
                  onChange={(e) => setGithub(e.target.value)}
                  placeholder="https://github.com/..."
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="rounded border-charcoal/30 text-charcoal focus:ring-0"
                />
                <span className="font-mono text-xs text-charcoal/60">
                  Feature in Selected Works
                </span>
              </label>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 rounded font-mono text-xs text-charcoal/60 hover:text-charcoal cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded bg-charcoal text-sand font-mono text-xs uppercase tracking-wider cursor-pointer"
                >
                  Save Project
                </button>
              </div>
            </div>
          </form>
        )}

        {otherProjects.length === 0 ? (
          <p className="text-sm text-charcoal/40 italic py-4">No archived projects found.</p>
        ) : (
          <div className="divide-y divide-charcoal/5">
            {otherProjects.map((project) => (
              <div
                key={project.id}
                className="group py-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2"
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h4 className="font-serif text-base font-medium text-charcoal">
                      {project.title}
                    </h4>
                    <span className="font-mono text-[10px] text-charcoal/40">{project.date}</span>
                    {project.tech.length > 0 && (
                      <span className="font-mono text-[9px] text-charcoal/40">
                        ({project.tech.join(", ").toLowerCase()})
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-charcoal/60 font-sans">{project.description}</p>
                </div>

                <div className="flex items-center gap-3 font-mono text-[10px] sm:self-start">
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal/60 hover:text-charcoal underline underline-offset-2 decoration-charcoal/20"
                    >
                      live
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-charcoal/60 hover:text-charcoal underline underline-offset-2 decoration-charcoal/20"
                    >
                      source
                    </a>
                  )}
                  <button
                    onClick={() => onDeleteProject(project.id)}
                    className="text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    title="Delete"
                  >
                    delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
