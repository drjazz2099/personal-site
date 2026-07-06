import React, { useState, useEffect } from "react";
import { ReadingHighlight, DailyHabits, Project, CVExperience, Writing } from "./types";
import PortfolioDashboard from "./components/PortfolioDashboard";
import CVDashboard from "./components/CVDashboard";
import AboutDashboard from "./components/AboutDashboard";
import PerspectivesDashboard from "./components/PerspectivesDashboard";
import ArticleReader from "./components/ArticleReader";
import { ModernTourismOSPage } from "./components/portfolio/ModernTourismOSPage";
import { ZeroOpsCommerceOSPage } from "./components/portfolio/ZeroOpsCommerceOSPage";
import { ZeroOpsServiceOSPage } from "./components/portfolio/ZeroOpsServiceOSPage";
import blogPosts from "./data/blog-posts.json";
import { motion, AnimatePresence } from "motion/react";

const PortfolioPageWrapper = ({ children, onBack }: { children: React.ReactNode; onBack: () => void }) => {
  return (
    <div className="fixed inset-0 bg-[#FAF8F5] z-[100] overflow-y-auto text-charcoal [font-family:Manrope,sans-serif]">
      <div className="bg-[#FAF8F5]/90 backdrop-blur-md sticky top-0 z-50 border-b border-charcoal/10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <button
            onClick={onBack}
            className="font-mono text-xs text-charcoal/60 hover:text-charcoal flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            ← back to portfolio
          </button>
          <span className="font-mono text-[10px] uppercase tracking-widest text-charcoal/40">case study ledger</span>
        </div>
      </div>
      <div className="pb-24">
        {children}
      </div>
    </div>
  );
};






const INITIAL_HIGHLIGHTS: ReadingHighlight[] = [
  {
    id: "hl-1",
    date: "Jul 3, 2026",
    bookTitle: "Meditations",
    author: "Marcus Aurelius",
    quote: "The impediment to action advances action. What stands in the way becomes the way.",
    reflection: "Directly relates to working climbing projects. A blank slab is not a barrier; the structural friction of that slab dictates the climbing path itself.",
  },
  {
    id: "hl-2",
    date: "Jun 30, 2026",
    bookTitle: "Zen Mind, Beginner's Mind",
    author: "Shunryu Suzuki",
    quote: "In the beginner's mind there are many possibilities, but in the expert's there are few.",
    reflection: "Essential when repeating climbing problems or starting vinyasa sequences. Erase the assumption of 'knowing' the grip, feel the friction fresh each attempt.",
  },
];

const INITIAL_WRITINGS: Writing[] = (blogPosts as any[])
  .map((post) => ({
    id: post.id,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    author: post.author,
    tags: post.tags,
    url: `/insights/${post.slug}`,
    readTime: post.readTime,
    hidden: post.hidden,
    image: post.image,
  }));

const INITIAL_HABITS: DailyHabits = {
  meditation: true,
  pranayama: false,
  fingerboard: true,
  reading: true,
  gripCheck: false,
};

const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Agentic Car Service GSM",
    description: "A digital nervous system for the modern service enterprise—transforming traditional mechanical craftsmanship into an intelligent, autonomous ecosystem.",
    tech: ["TypeScript", "Voice AI", "Agentic ERP", "React", "TailwindCSS"],
    featured: true,
    date: "Jun 2026",
    url: "https://www.nyzh.ai/en/agentic-car-service-management-system",
    image: "/images/service-dashboard.png"
  },
  {
    id: "proj-2",
    title: "Modern Tourism OS",
    description: "A state-level intelligence layer that unifies visitor signals, municipal data, and operational workflows to optimize tourism outcomes in real time.",
    tech: ["TypeScript", "React", "TailwindCSS", "Agentic Orchestration", "Mapbox"],
    featured: true,
    date: "Apr 2026",
    url: "https://www.nyzh.ai/en/modern-tourism-os",
    image: "/images/dashboard.png"
  },
  {
    id: "proj-3",
    title: "Zero-Ops eCommerce OS",
    description: "Autonomous storefront operations for merchandising, demand planning, and campaign execution with minimal manual intervention.",
    tech: ["TypeScript", "React", "Node.js", "Express", "Multi-Agent Systems"],
    featured: true,
    date: "Feb 2026",
    url: "https://www.nyzh.ai/en/zero-ops-ecommerce-os",
    image: "/images/commerce-dashboard.png"
  },
  {
    id: "proj-4",
    title: "AI Strategy for Enterprises",
    description: "A structured approach to help leadership identify high-impact AI opportunities, master the build vs. learn paradigm, and guide custom IP development.",
    tech: ["AI Strategy", "Enterprise AI", "Autonomous Agents", "ROI Roadmaps"],
    featured: true,
    date: "Jul 2026",
    url: "https://www.nyzh.ai/en/insights/ai-strategy-for-enterprises",
    image: "/images/enterprise-autonomous-roi.jpg"
  }
];

const INITIAL_CV: CVExperience[] = [
  {
    id: "cv-1",
    role: "CTO & Principal AI Architect",
    company: "NYZH (nyzh.ai)",
    location: "Zürich, Switzerland",
    period: "Oct 2022 - Present",
    description: [
      "Act as Google Cloud Partnership Lead & Pre-Sales Architect, directing technical discovery and engineering delivery of enterprise GenAI/LLM systems.",
      "Architect secure, privacy-preserving technical platforms (Confidential Computing) for highly regulated financial institutions (e.g. BIS, Bank of England).",
      "Develop and deploy production semantic search and agentic workflows for eCommerce, tourism, and community engagement domains."
    ],
    skills: ["AI Architecture", "GenAI/LLMs", "Confidential Computing", "Google Cloud", "TypeScript", "Python"]
  },
  {
    id: "cv-2",
    role: "Head of Innovation & Consulting Services",
    company: "Swisscom Group (incl. Swisscom Blockchain)",
    location: "Zürich, Switzerland",
    period: "Jul 2017 - Oct 2022",
    description: [
      "Led technical execution and deployment of production Blockchain and Machine Learning solutions for financial and pharmaceutical enterprises.",
      "Authored enterprise proof-of-concepts and reference architectures to accelerate partner sales and commercial deployment cycles."
    ],
    skills: ["Innovation Management", "Blockchain", "Machine Learning", "Platform Engineering", "Pre-Sales"]
  },
  {
    id: "cv-3",
    role: "Principal Consultant & Head of Learning Culture",
    company: "ERNI Consulting",
    location: "Zürich, Switzerland",
    period: "Sep 2012 - Jun 2017",
    description: [
      "Orchestrated US market expansion and evaluated complex enterprise systems for key accounts as Fractional CTO.",
      "Engineered health system integrations for Roche Diagnostics medical instruments under strict DevSecOps and regulatory criteria.",
      "Mentored teams on Test-Driven Development (TDD), Pair Programming, Automated Acceptance Testing, and CI/CD pipelines.",
      "Cultivated a technical learning community across 9 international locations through coding dojos and hackathons."
    ],
    skills: ["TDD", "CI/CD", "DevSecOps", "Technical Enablement", "Team Leadership"]
  },
  {
    id: "cv-4",
    role: "Head of Agile Transformation & DevOps",
    company: "Credit Suisse",
    location: "Zürich, Switzerland",
    period: "2011 - 2012",
    description: [
      "Implemented enterprise-level CI/CD pipelines and mentored developers in Test-Driven Development (TDD) and agile methodologies."
    ],
    skills: ["DevOps", "CI/CD", "TDD", "Agile Coaching"]
  },
  {
    id: "cv-5",
    role: "Head of Technology",
    company: "7digital",
    location: "London, UK",
    period: "2006 - 2011",
    description: [
      "Led software architecture, cloud migrations, and implemented semantic search infrastructures using Solr."
    ],
    skills: ["System Architecture", "Cloud Migration", ".NET", "Semantic Search"]
  },
  {
    id: "cv-6",
    role: "Principal Consultant",
    company: "Accenture",
    location: "Zürich, Switzerland",
    period: "2004 - 2006",
    description: [
      "Directed .NET application architectures and enterprise project delivery for multinational clients."
    ],
    skills: [".NET Architecture", "Project Delivery", "Consulting"]
  },
  {
    id: "cv-7",
    role: "Software Dev Team Leader",
    company: "Warner Bros Inc.",
    location: "London & Tokyo",
    period: "2000 - 2004",
    description: [
      "Managed international software engineering teams delivering digital assets across Europe and Asia."
    ],
    skills: ["Team Management", "Software Engineering", "Java", "C++"]
  }
];

type ActiveTab = "about" | "portfolio" | "perspectives" | "cv";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(() => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    const path = parts[0];
    if (path === "portfolio" || path === "perspectives" || path === "cv") {
      return path;
    }
    return "about";
  });
  const [activeArticleId, setActiveArticleId] = useState<string | null>(() => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    if (parts[0] === "insights" && parts[1]) {
      return parts[1];
    }
    return null;
  });
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(() => {
    const parts = window.location.pathname.split("/").filter(Boolean);
    if (parts[0] === "portfolio" && parts[1]) {
      return parts[1];
    }
    return null;
  });


  const [highlights, setHighlights] = useState<ReadingHighlight[]>(() => {
    const saved = localStorage.getItem("ge_highlights");
    return saved ? JSON.parse(saved) : INITIAL_HIGHLIGHTS;
  });
  const [habits, setHabits] = useState<DailyHabits>(() => {
    const saved = localStorage.getItem("ge_habits");
    return saved ? JSON.parse(saved) : INITIAL_HABITS;
  });
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem("ge_streak");
    return saved ? Number(saved) : 4;
  });
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem("ge_projects");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Project[];
        if (
          parsed.some(p => p.title.includes("Respire") || p.title.includes("Kinematics") || p.title.includes("Grounded")) ||
          !parsed.some(p => p.id === "proj-4" || p.title.includes("Strategy for Enterprises")) ||
          !parsed.some(p => p.image)
        ) {
          localStorage.setItem("ge_projects", JSON.stringify(INITIAL_PROJECTS));
          return INITIAL_PROJECTS;
        }
        return parsed;
      } catch (e) {
        return INITIAL_PROJECTS;
      }
    }
    return INITIAL_PROJECTS;
  });
  const [experiences, setExperiences] = useState<CVExperience[]>(() => {
    const saved = localStorage.getItem("ge_experiences");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as CVExperience[];
        if (parsed.some(e => e.company.includes("SomaLabs") || e.company.includes("Vertebra"))) {
          localStorage.setItem("ge_experiences", JSON.stringify(INITIAL_CV));
          return INITIAL_CV;
        }
        return parsed;
      } catch (e) {
        return INITIAL_CV;
      }
    }
    return INITIAL_CV;
  });
  const [writings, setWritings] = useState<Writing[]>(() => {
    const saved = localStorage.getItem("ge_writings");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Writing[];
        if (
          parsed.some(w => w.title && w.title.includes("Deterministic")) &&
          parsed.some(w => w.id === "ai-strategy-for-enterprises") &&
          parsed.some(w => w.image)
        ) {
          return parsed;
        }
      } catch (e) {
        // Fallback
      }
    }
    localStorage.setItem("ge_writings", JSON.stringify(INITIAL_WRITINGS));
    return INITIAL_WRITINGS;
  });
  const [thoughtJournal, setThoughtJournal] = useState(() => {
    const saved = localStorage.getItem("ge_journal");
    return saved || "Today I practiced high-tension heel-hooks but felt my mind wandering to project deliverables. Starting Yin yoga to release the lumbar cage...";
  });
  const [currentIntention, setCurrentIntention] = useState("Sthira Sukham (Stability & Ease)");

  // Persist state updates to LocalStorage
  useEffect(() => {
    localStorage.setItem("ge_writings", JSON.stringify(writings));
  }, [writings]);





  useEffect(() => {
    localStorage.setItem("ge_highlights", JSON.stringify(highlights));
  }, [highlights]);

  useEffect(() => {
    localStorage.setItem("ge_habits", JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem("ge_streak", streak.toString());
  }, [streak]);

  useEffect(() => {
    localStorage.setItem("ge_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("ge_experiences", JSON.stringify(experiences));
  }, [experiences]);

  useEffect(() => {
    localStorage.setItem("ge_journal", thoughtJournal);
  }, [thoughtJournal]);

  // Sync tab state with browser navigation (back/forward buttons)
  useEffect(() => {
    const handlePopState = () => {
      const parts = window.location.pathname.split("/").filter(Boolean);
      if (parts[0] === "insights" && parts[1]) {
        setActiveArticleId(parts[1]);
        setActiveProjectSlug(null);
        setActiveTab("about");
      } else if (parts[0] === "portfolio" && parts[1]) {
        setActiveArticleId(null);
        setActiveProjectSlug(parts[1]);
        setActiveTab("portfolio");
      } else {
        setActiveArticleId(null);
        setActiveProjectSlug(null);
        const path = parts[0];
        if (path === "portfolio" || path === "perspectives" || path === "cv") {
          setActiveTab(path);
        } else {
          setActiveTab("about");
        }
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleTabChange = (tab: ActiveTab) => {
    setActiveArticleId(null);
    setActiveProjectSlug(null);
    setActiveTab(tab);
    const newPath = tab === "about" ? "/" : `/${tab}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, "", newPath);
    }
  };

  const handleArticleClick = (slug: string) => {
    setActiveArticleId(slug);
    setActiveProjectSlug(null);
    const newPath = `/insights/${slug}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, "", newPath);
    }
  };

  const handleProjectClick = (slug: string) => {
    if (slug === "ai-strategy-for-enterprises") {
      handleArticleClick("ai-strategy-for-enterprises");
      return;
    }
    setActiveProjectSlug(slug);
    const newPath = `/portfolio/${slug}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, "", newPath);
    }
  };

  const handleBackFromProject = () => {
    setActiveProjectSlug(null);
    const newPath = "/portfolio";
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, "", newPath);
    }
  };

  const handleBackToDashboard = () => {
    setActiveArticleId(null);
    setActiveProjectSlug(null);
    const newPath = activeTab === "about" ? "/" : `/${activeTab}`;
    if (window.location.pathname !== newPath) {
      window.history.pushState(null, "", newPath);
    }
  };

  // Handle habit toggling and auto-advancing streaks
  const handleToggleHabit = (key: keyof DailyHabits) => {
    const updated = { ...habits, [key]: !habits[key] };
    setHabits(updated);

    // If all checked, increment streak
    const beforeCheckCount = Object.values(habits).filter(Boolean).length;
    const afterCheckCount = Object.values(updated).filter(Boolean).length;
    if (beforeCheckCount < 5 && afterCheckCount === 5) {
      setStreak((prev) => prev + 1);
    }
  };

  const handleResetHabits = () => {
    setHabits({
      meditation: false,
      pranayama: false,
      fingerboard: false,
      reading: false,
      gripCheck: false,
    });
  };

  const handleAddProject = (newProject: Project) => {
    setProjects([newProject, ...projects]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const handleAddExperience = (newExp: CVExperience) => {
    setExperiences([newExp, ...experiences]);
  };

  const handleDeleteExperience = (id: string) => {
    setExperiences(experiences.filter((e) => e.id !== id));
  };

  const handleResetExperiences = () => {
    setExperiences(INITIAL_CV);
  };



  return (
    <div className="min-h-screen bg-[#FAF8F5] text-charcoal font-sans selection:bg-charcoal/10 py-12 px-6 sm:px-8 max-w-3xl mx-auto space-y-10">
      {/* Editorial Page Header */}
      <header className="space-y-4 pb-6">
        <div className="space-y-1">
          <h1
            onClick={() => handleTabChange("about")}
            className="font-serif text-3xl font-medium tracking-tight text-charcoal leading-none cursor-pointer hover:text-charcoal/80 transition-colors inline-block"
          >
            Jazz Kang
          </h1>
          <p className="font-mono text-xs uppercase tracking-wider text-charcoal/50 leading-relaxed pt-0.5">
            Technology with Intent
          </p>
          <p className="font-sans text-sm text-charcoal/60 leading-relaxed pt-1.5">
            Senior technology leader bridging complex architecture with creative, go-to-market delivery.
          </p>
        </div>




      </header>

      {/* Paco-style simple horizontal navigation links */}
      <nav className="flex flex-wrap gap-x-4 gap-y-2 border-b border-charcoal/10 pb-3 font-mono text-[11px] text-charcoal/40 select-none uppercase tracking-wider">
        {[
          { id: "about", label: "about" },
          { id: "portfolio", label: "portfolio" },
          { id: "perspectives", label: "perspectives" },
          { id: "cv", label: "cv" },
        ].map((tab, idx) => {
          const isActive = activeTab === tab.id;
          return (
            <React.Fragment key={tab.id}>
              {idx > 0 && <span>/</span>}
              <button
                onClick={() => handleTabChange(tab.id as ActiveTab)}
                className={`transition-colors hover:text-charcoal cursor-pointer font-bold ${
                  isActive ? "text-charcoal underline underline-offset-4 decoration-charcoal/35" : "text-charcoal/40"
                }`}
              >
                {tab.label}
              </button>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Dynamic Content Frame with light slide/fade transition */}
      <main className="min-h-[400px]">
        <AnimatePresence mode="wait">
          {activeArticleId ? (
            <motion.div
              key={`article-${activeArticleId}`}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.15 }}
            >
              {(() => {
                const article = writings.find((w) => w.id === activeArticleId);
                if (article) {
                  return (
                    <ArticleReader
                      article={article}
                      onBack={handleBackToDashboard}
                    />
                  );
                }
                return (
                  <div className="space-y-4 text-center py-12">
                    <p className="text-sm text-charcoal/40 italic">Article not found.</p>
                    <button onClick={handleBackToDashboard} className="text-[10px] font-mono uppercase tracking-widest underline decoration-charcoal/20 hover:text-charcoal cursor-pointer">
                      Back to Dashboard
                    </button>
                  </div>
                );
              })()}
            </motion.div>
          ) : activeProjectSlug ? (
            <motion.div
              key={`project-${activeProjectSlug}`}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.15 }}
            >
              {(() => {
                if (activeProjectSlug === "modern-tourism-os") {
                  return (
                    <PortfolioPageWrapper onBack={handleBackFromProject}>
                      <ModernTourismOSPage />
                    </PortfolioPageWrapper>
                  );
                }
                if (activeProjectSlug === "zero-ops-ecommerce-os") {
                  return (
                    <PortfolioPageWrapper onBack={handleBackFromProject}>
                      <ZeroOpsCommerceOSPage />
                    </PortfolioPageWrapper>
                  );
                }
                if (activeProjectSlug === "agentic-car-service-management-system") {
                  return (
                    <PortfolioPageWrapper onBack={handleBackFromProject}>
                      <ZeroOpsServiceOSPage />
                    </PortfolioPageWrapper>
                  );
                }
                return (
                  <div className="space-y-4 text-center py-12">
                    <p className="text-sm text-charcoal/40 italic">Project not found.</p>
                    <button onClick={handleBackFromProject} className="text-[10px] font-mono uppercase tracking-widest underline decoration-charcoal/20 hover:text-charcoal cursor-pointer">
                      Back to Portfolio
                    </button>
                  </div>
                );
              })()}
            </motion.div>
          ) : (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === "about" && (
                <AboutDashboard
                  projects={projects}
                  writings={writings}
                  onArticleClick={handleArticleClick}
                  onProjectClick={handleProjectClick}
                />
              )}

              {activeTab === "perspectives" && (
                <PerspectivesDashboard
                  highlights={highlights}
                  onAddHighlight={(hl) => setHighlights([hl, ...highlights])}
                  onDeleteHighlight={(id) => setHighlights(highlights.filter((h) => h.id !== id))}
                  habits={habits}
                  streak={streak}
                  onToggleHabit={handleToggleHabit}
                  onResetHabits={handleResetHabits}
                  writings={writings}
                  onArticleClick={handleArticleClick}
                />
              )}

              {activeTab === "portfolio" && (
                <PortfolioDashboard
                  projects={projects}
                  onAddProject={handleAddProject}
                  onDeleteProject={handleDeleteProject}
                  onProjectClick={handleProjectClick}
                />
              )}

              {activeTab === "cv" && (
                <CVDashboard
                  experiences={experiences}
                  onAddExperience={handleAddExperience}
                  onDeleteExperience={handleDeleteExperience}
                  onResetExperiences={handleResetExperiences}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer copyright and status lines */}
      <footer className="border-t border-charcoal/10 pt-8 text-center text-[10px] text-charcoal/30 font-mono flex flex-col sm:flex-row justify-between items-center gap-2">
        <span>Jazz Kang ledger {new Date().getFullYear()}</span>
        <div className="flex gap-3">
          <span>grit: stable</span>
          <span>soma: aligned</span>
        </div>
      </footer>
    </div>
  );
}
