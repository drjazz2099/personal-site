import React from "react";
import { Project, Writing } from "../types";
import { ExternalLink, Github, BookOpen, Sparkles } from "lucide-react";

interface AboutDashboardProps {
  projects: Project[];
  writings: Writing[];
  onArticleClick: (id: string) => void;
  onProjectClick?: (slug: string) => void;
}

const getProjectSlug = (url?: string) => {
  if (!url) return null;
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1] || null;
};

export default function AboutDashboard({
  projects,
  writings,
  onArticleClick,
  onProjectClick,
}: AboutDashboardProps) {
  const featuredProjects = projects.filter((p) => p.featured);
  const recentWritings = writings.filter((w) => w.author === "Jazz Kang" && !w.hidden).slice(0, 4);


  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4 font-sans">
      {/* Bio section with Photo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div className="md:col-span-2 space-y-6 text-charcoal/95 leading-relaxed text-base font-normal">
          <p className="first-letter:text-4xl first-letter:font-serif first-letter:float-left first-letter:mr-2 first-letter:text-charcoal first-letter:font-semibold">
            I am a senior technology leader and architect who believes that deep technical expertise must always serve a strategic purpose. Throughout my career, I have focused on bridging complex software architecture with real-world market delivery, helping organizations scale their engineering capabilities and navigate emerging technologies. I don’t believe in technology for its own sake—everything I build is guided by intent, lean execution, and measurable business impact.
          </p>

          <p>
            Outside of technology, that same focus drives my personal pursuits. I am a dedicated, long-term practitioner of Ashtanga yoga and an avid alpine climber. Both require the same traits that make a strong engineering leader: intense focus, structured discipline, acute risk management, and the ability to maintain complete composure under high pressure.
          </p>
        </div>

        <div className="md:col-span-1 flex justify-center md:justify-end">
          <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-full md:h-auto md:aspect-square rounded-lg overflow-hidden border border-charcoal/10 bg-charcoal/[0.03] shadow-sm group">
            <img
              src="/src/assets/jazz_portrait.png"
              alt="Jazz Kang Portrait"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  const fallback = parent.querySelector(".portrait-fallback");
                  if (fallback) fallback.classList.remove("hidden");
                }
              }}
            />
            {/* Elegant, stylized fallback card */}
            <div className="portrait-fallback hidden absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-charcoal/[0.02] to-charcoal/[0.08] p-5 text-center">
              <div className="w-16 h-16 rounded-full bg-charcoal/5 border border-charcoal/10 flex items-center justify-center mb-3">
                <span className="font-serif text-xl font-medium text-charcoal/70">JK</span>
              </div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-charcoal/40">Jazz Kang</span>
              <span className="font-sans text-[10px] text-charcoal/50 mt-1 italic">Technology with Intent</span>
              <p className="text-[10px] text-charcoal/30 mt-4 leading-normal max-w-[140px]">
                To activate, save your photo as <code className="font-mono bg-charcoal/5 px-1 py-0.5 rounded text-[9px]">src/assets/jazz_portrait.png</code>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Aesthetic grid / callout of interests */}
      <div className="pt-8 border-t border-charcoal/10">
        <div className="space-y-2">
          <span className="font-mono text-xs uppercase tracking-widest text-charcoal/40">Technical Philosophy</span>
          <p className="text-sm text-charcoal/70 leading-relaxed font-serif italic">
            "Simplicity is prerequisite for reliability. Complex architectures should only be deployed when the problem is inherently non-reducible."
          </p>
        </div>
      </div>

      {/* Featured Portfolio */}
      <div className="space-y-6 pt-10 border-t border-charcoal/10">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-charcoal/50" /> Featured Portfolio
          </span>
        </div>

        {featuredProjects.length === 0 ? (
          <p className="text-sm text-charcoal/40 italic">No featured projects found.</p>
        ) : (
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
                          className={`font-serif text-base font-semibold text-charcoal ${slug ? "cursor-pointer hover:underline" : ""}`}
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
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Recent Writings */}
      <div className="space-y-6 pt-10 border-t border-charcoal/10">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-charcoal/50" /> Recent Writings
          </span>
          <a
            href="https://www.nyzh.ai/en/insights"
            target="_blank"
            rel="noreferrer"
            className="font-mono text-[10px] text-charcoal/40 hover:text-charcoal transition-colors underline underline-offset-2 decoration-charcoal/20 flex items-center gap-1"
          >
            view all <ExternalLink className="w-2.5 h-2.5" />
          </a>
        </div>

        {recentWritings.length === 0 ? (
          <p className="text-sm text-charcoal/40 italic">No recent writings found.</p>
        ) : (
          <div className="space-y-6 divide-y divide-charcoal/5">
            {recentWritings.map((writing, idx) => (
              <div
                key={writing.id}
                className={`flex flex-col sm:flex-row gap-6 items-start ${idx > 0 ? "pt-6" : ""}`}
              >
                {writing.image && (
                  <div
                    onClick={() => onArticleClick(writing.id)}
                    className="w-full sm:w-32 aspect-[16/10] sm:aspect-[16/9] rounded border border-charcoal/10 bg-charcoal/[0.02] overflow-hidden cursor-pointer hover:border-charcoal/30 hover:shadow-sm transition-all flex-shrink-0"
                  >
                    <img
                      src={writing.image}
                      alt={writing.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex-1 space-y-2.5 w-full">
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h4 className="font-serif text-base font-semibold text-charcoal group">
                      <button
                        onClick={() => onArticleClick(writing.id)}
                        className="hover:text-charcoal/80 text-left transition-colors cursor-pointer"
                      >
                        {writing.title}
                      </button>
                    </h4>
                    <div className="flex items-center gap-2 text-charcoal/40 font-mono text-[10px] sm:self-start whitespace-nowrap">
                      <span>{writing.date}</span>
                      <span>•</span>
                      <span>{writing.readTime}</span>
                    </div>
                  </div>

                  <p className="text-sm text-charcoal/70 leading-relaxed font-sans">
                    {writing.excerpt}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {writing.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] text-charcoal/50 bg-charcoal/5 px-2 py-0.5 rounded-full"
                      >
                        {tag.toLowerCase()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
