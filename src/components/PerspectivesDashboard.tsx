import React, { useState, useEffect } from "react";
import { ReadingHighlight, DailyHabits, Writing } from "../types";
import YogaDashboard from "./YogaDashboard";
import PhilosophyDashboard from "./PhilosophyDashboard";
import HabitTracker from "./HabitTracker";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, BookOpen, Activity, Sparkles, Trash, Plus } from "lucide-react";

interface PerspectivesDashboardProps {
  highlights: ReadingHighlight[];
  onAddHighlight: (hl: ReadingHighlight) => void;
  onDeleteHighlight: (id: string) => void;
  habits: DailyHabits;
  streak: number;
  onToggleHabit: (key: keyof DailyHabits) => void;
  onResetHabits: () => void;
  writings: Writing[];
  onArticleClick: (id: string) => void;
}

type SubTab = "professional" | "movement" | "learning";

interface ProfessionalReflection {
  id: string;
  date: string;
  topic: "Architecture" | "Leadership" | "Delivery";
  title: string;
  content: string;
}

const INITIAL_PROF_NOTES: ProfessionalReflection[] = [
  {
    id: "prof-1",
    date: "Jun 15, 2026",
    topic: "Architecture",
    title: "Intentional Tech & Lean Engineering",
    content: "Avoid technology for its own sake. Before introducing any heavy external library, state-management wrapper, or database module, verify if a simple clean TypeScript function satisfies the prompt. True software craftsmanship is demonstrated through disciplined restraint."
  },
  {
    id: "prof-2",
    date: "May 28, 2026",
    topic: "Leadership",
    title: "Composure Under Outage Pressure",
    content: "Like alpine climbing in sub-zero winds, production engineering crises require absolute, quiet composure. Panicking creates operational noise and leads to erratic decision-making. Deep, structured breathing paired with deliberate, step-by-step technical triage secures the system safely."
  },
  {
    id: "prof-3",
    date: "Apr 10, 2026",
    topic: "Delivery",
    title: "The Fallacy of Mock Integrations",
    content: "Never build flimsy mock interfaces to temporarily satisfy previews. From day zero, establish robust API routes, proper exception boundaries, and direct integrations. Real connections surface the actual latency, rate limits, and network edge cases that mock data hides."
  }
];

export default function PerspectivesDashboard({
  highlights,
  onAddHighlight,
  onDeleteHighlight,
  habits,
  streak,
  onToggleHabit,
  onResetHabits,
  writings,
  onArticleClick,
}: PerspectivesDashboardProps) {
  const [subTab, setSubTab] = useState<SubTab>("professional");


  // Professional reflections local state with local storage persistence
  const [profNotes, setProfNotes] = useState<ProfessionalReflection[]>(() => {
    const saved = localStorage.getItem("ge_prof_notes");
    return saved ? JSON.parse(saved) : INITIAL_PROF_NOTES;
  });

  const [noteTopic, setNoteTopic] = useState<"Architecture" | "Leadership" | "Delivery">("Architecture");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");

  useEffect(() => {
    localStorage.setItem("ge_prof_notes", JSON.stringify(profNotes));
  }, [profNotes]);

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;

    const newNote: ProfessionalReflection = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      topic: noteTopic,
      title: noteTitle,
      content: noteContent
    };

    setProfNotes([newNote, ...profNotes]);
    setNoteTitle("");
    setNoteContent("");
  };

  const handleDeleteNote = (id: string) => {
    setProfNotes(profNotes.filter((n) => n.id !== id));
  };

  const subTabs: { id: SubTab; label: string }[] = [
    { id: "professional", label: "professional" },
    { id: "movement", label: "movement" },
    { id: "learning", label: "learning" },
  ];

  const completedHabitsCount = Object.values(habits).filter(Boolean).length;
  const totalHabitsCount = Object.keys(habits).length;

  const totalYogaMinutes = yogaLogs.reduce((acc, log) => acc + log.duration, 0);

  return (
    <div className="space-y-6 font-sans">
      {/* Sub-navigation bar inside Perspectives */}
      <div className="flex flex-col gap-2 pb-2 border-b border-charcoal/5">
        <span className="font-mono text-[9px] uppercase tracking-widest text-charcoal/40">
          Disciplines & Practices
        </span>
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-charcoal/50 select-none lowercase">
          {subTabs.map((tab, idx) => {
            const isActive = subTab === tab.id;
            return (
              <React.Fragment key={tab.id}>
                {idx > 0 && <span className="text-charcoal/20">|</span>}
                <button
                  onClick={() => setSubTab(tab.id)}
                  className={`transition-colors hover:text-charcoal cursor-pointer font-medium ${
                    isActive
                      ? "text-charcoal font-semibold underline underline-offset-4 decoration-charcoal/40"
                      : "text-charcoal/50"
                  }`}
                >
                  {tab.label}
                </button>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Render selected component */}
      <div className="pt-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={subTab}
            initial={{ opacity: 0, y: 3 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -3 }}
            transition={{ duration: 0.12 }}
          >

            {/* PROFESSIONAL SUB-TAB */}
            {subTab === "professional" && (
              <div className="space-y-12 max-w-3xl mx-auto py-4">
                {/* Published Articles */}
                <div className="space-y-4">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-charcoal/40 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-charcoal/50" /> Published Articles
                  </span>
                  <div className="grid grid-cols-1 gap-4">
                    {writings.filter((w) => !w.hidden).map((writing) => (
                      <div
                        key={writing.id}
                        onClick={() => onArticleClick(writing.id)}
                        className="p-5 rounded border border-charcoal/10 hover:border-charcoal/30 bg-charcoal/[0.01] hover:bg-transparent transition-all flex flex-col sm:flex-row gap-6 items-start cursor-pointer"
                      >
                        {writing.image && (
                          <div className="w-full sm:w-28 aspect-[16/10] sm:aspect-[16/9] rounded border border-charcoal/10 bg-charcoal/[0.02] overflow-hidden flex-shrink-0">
                            <img
                              src={writing.image}
                              alt={writing.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 space-y-1.5 w-full">
                          <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                            <h4 className="font-serif text-sm font-semibold text-charcoal hover:text-charcoal/80 transition-colors">
                              {writing.title}
                            </h4>
                            <div className="flex items-center gap-2 font-mono text-[9px] text-charcoal/40 sm:self-start whitespace-nowrap">
                              <span>{writing.date}</span>
                              <span>•</span>
                              <span>{writing.readTime}</span>
                            </div>
                          </div>
                          <p className="text-xs text-charcoal/60 line-clamp-2">{writing.excerpt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Reflections */}
                <div className="space-y-6 pt-8 border-t border-charcoal/10">
                  <div className="space-y-2">
                    <h3 className="font-serif text-lg font-medium text-charcoal">Architecture & Leadership Reflections</h3>
                    <p className="text-sm text-charcoal/60 leading-relaxed">
                      Strategic engineering lessons logged in real time. Hard-earned tenets mapping technology architectures to clean, go-to-market execution.
                    </p>
                  </div>

                  {/* Note entry form */}
                  <form onSubmit={handleAddNote} className="space-y-4 p-5 rounded border border-charcoal/10 bg-charcoal/[0.01]">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-charcoal/40">Log Professional Tenet</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                      <div className="space-y-1">
                        <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Topic</label>
                        <select
                          value={noteTopic}
                          onChange={(e) => setNoteTopic(e.target.value as any)}
                          className="w-full text-xs bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1 focus:outline-none cursor-pointer font-medium font-mono"
                        >
                          <option value="Architecture">Architecture</option>
                          <option value="Leadership">Leadership</option>
                          <option value="Delivery">Delivery</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2 space-y-1">
                        <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Title</label>
                        <input
                          type="text"
                          value={noteTitle}
                          onChange={(e) => setNoteTitle(e.target.value)}
                          placeholder="e.g. Composition Over Inherited State"
                          className="w-full text-xs bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1 focus:outline-none placeholder:text-charcoal/30 font-medium"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Reflection / Core Lesson</label>
                      <textarea
                        value={noteContent}
                        onChange={(e) => setNoteContent(e.target.value)}
                        placeholder="State your technical or organizational observation briefly with actionable clarity..."
                        rows={2}
                        className="w-full text-xs bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1 focus:outline-none placeholder:text-charcoal/30 font-medium font-serif resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="bg-charcoal text-sand text-[10px] font-mono uppercase tracking-widest px-4 py-1.5 rounded hover:bg-charcoal/95 transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Plus className="w-3 h-3" /> log tenet
                    </button>
                  </form>

                  {/* Refined notes display */}
                  <div className="space-y-6">
                    {profNotes.map((note) => (
                      <div key={note.id} className="group relative border-l border-charcoal/15 pl-4 py-1 space-y-1.5">
                        <div className="flex justify-between items-baseline gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] uppercase tracking-widest bg-charcoal/5 px-1.5 py-0.5 text-charcoal/60 rounded">
                              {note.topic.toLowerCase()}
                            </span>
                            <h4 className="font-serif text-sm font-semibold text-charcoal">{note.title}</h4>
                          </div>
                          <span className="font-mono text-[9px] text-charcoal/35">{note.date}</span>
                        </div>
                        <p className="text-sm text-charcoal/70 leading-relaxed font-sans">{note.content}</p>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-charcoal/20 hover:text-charcoal transition-all opacity-0 group-hover:opacity-100"
                          title="Delete reflection"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MOVEMENT SUB-TAB */}
            {subTab === "movement" && (
              <div className="space-y-6">
                <YogaDashboard
                  logs={yogaLogs}
                  onAddLog={onAddYogaLog}
                  onDeleteLog={onDeleteYogaLog}
                />
              </div>
            )}

            {/* LEARNING SUB-TAB */}
            {subTab === "learning" && (
              <div className="space-y-10">
                {/* Standard Focus & Discipline Habit Tracker */}
                <HabitTracker
                  habits={habits}
                  streak={streak}
                  onToggleHabit={onToggleHabit}
                  onResetHabits={onResetHabits}
                />

                <div className="pt-10 border-t border-charcoal/10">
                  <PhilosophyDashboard
                    highlights={highlights}
                    onAddHighlight={onAddHighlight}
                    onDeleteHighlight={onDeleteHighlight}
                  />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

