import React, { useState } from "react";
import { CVExperience } from "../types";
import { Plus, Trash, Briefcase, GraduationCap, Award, BookOpen } from "lucide-react";

interface CVDashboardProps {
  experiences: CVExperience[];
  onAddExperience: (exp: CVExperience) => void;
  onDeleteExperience: (id: string) => void;
  onResetExperiences: () => void;
}

const DEFAULT_SKILLS = {
  languages: ["Python", "TypeScript", "C#", "Go", "SQL", "HTML/CSS"],
  frameworks: ["React", "Next.js", "Express", "Vite", "TailwindCSS", "LangChain"],
  somatic: ["Ashtanga Yoga", "Alpine Climbing", "Bouldering", "Focus & Discipline"],
};

export default function CVDashboard({
  experiences,
  onAddExperience,
  onDeleteExperience,
  onResetExperiences,
}: CVDashboardProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [role, setRole] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [period, setPeriod] = useState("");
  const [descInput, setDescInput] = useState("");
  const [skillsInput, setSkillsInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!role.trim() || !company.trim() || !period.trim()) return;

    const newExp: CVExperience = {
      id: crypto.randomUUID(),
      role: role.trim(),
      company: company.trim(),
      location: location.trim() || undefined,
      period: period.trim(),
      description: descInput
        .split("\n")
        .map((line) => line.trim())
        .filter((line) => line.length > 0),
      skills: skillsInput
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0),
    };

    onAddExperience(newExp);
    setRole("");
    setCompany("");
    setLocation("");
    setPeriod("");
    setDescInput("");
    setSkillsInput("");
    setShowAddForm(false);
  };

  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {/* Intro section */}
      <div className="space-y-3">
        <h2 className="font-serif text-2xl font-medium text-charcoal">Curriculum Vitae</h2>
        <p className="text-sm text-charcoal/60 leading-relaxed">
          The structural timeline of roles, skills, and academic grounding. An elegant, balanced history of technical focus and somatic exploration.
        </p>
      </div>

      {/* Professional Profile */}
      <div className="space-y-4 pt-4 border-t border-charcoal/10">
        <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40">Profile Summary</span>
        <div className="space-y-3 text-sm text-charcoal/80 leading-relaxed font-sans">
          <p>
            Strategic technology leader and AI Architect with 25+ years of experience bridging business vision and engineering execution. A hands-on coder (Python, C#, TypeScript) with a proven track record scaling innovation units, orchestrating partnerships, and securing product-market fit.
          </p>
          <p>
            Outside of technology, that same focus drives my personal pursuits. I am a dedicated practitioner of Ashtanga yoga and an avid alpine climber. Both require the same traits that make a strong engineering leader: intense focus, structured discipline, acute risk management, and the ability to maintain complete composure under high pressure.
          </p>
        </div>
      </div>

      {/* Skills Matrix */}
      <div className="space-y-6 pt-6 border-t border-charcoal/10">
        <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40">Core Competencies</span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="space-y-2">
            <h4 className="font-serif text-sm font-semibold text-charcoal">Languages</h4>
            <div className="flex flex-wrap gap-1">
              {DEFAULT_SKILLS.languages.map((s) => (
                <span key={s} className="font-mono text-[10px] text-charcoal/60 bg-charcoal/5 px-2 py-0.5 rounded">
                  {s.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-serif text-sm font-semibold text-charcoal">Frameworks & Tools</h4>
            <div className="flex flex-wrap gap-1">
              {DEFAULT_SKILLS.frameworks.map((s) => (
                <span key={s} className="font-mono text-[10px] text-charcoal/60 bg-charcoal/5 px-2 py-0.5 rounded">
                  {s.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <h4 className="font-serif text-sm font-semibold text-charcoal">Hobbies</h4>
            <div className="flex flex-wrap gap-1">
              {DEFAULT_SKILLS.somatic.map((s) => (
                <span key={s} className="font-mono text-[10px] text-charcoal/60 bg-charcoal/5 px-2 py-0.5 rounded">
                  {s.toLowerCase()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <div className="space-y-6 pt-6 border-t border-charcoal/10">
        <div className="flex justify-between items-baseline">
          <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40">Professional Timeline</span>
          <div className="flex gap-4">
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="font-mono text-xs text-charcoal/50 hover:text-charcoal underline underline-offset-4 decoration-charcoal/20 transition-all cursor-pointer"
            >
              add role
            </button>
            <button
              onClick={onResetExperiences}
              className="font-mono text-xs text-charcoal/30 hover:text-charcoal transition-all cursor-pointer"
            >
              reset to defaults
            </button>
          </div>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleSubmit}
            className="space-y-4 p-5 rounded border border-charcoal/20 bg-charcoal/[0.02]"
          >
            <h4 className="font-serif text-sm font-medium text-charcoal">Create Role Entry</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Role Title</label>
                <input
                  type="text"
                  required
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. Senior Software Engineer"
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Company Name</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Acme Systems"
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Period</label>
                <input
                  type="text"
                  required
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  placeholder="e.g. 2024 - Present or Jul 2021 - Oct 2023"
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>

              <div className="space-y-1">
                <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">Location (Optional)</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. San Francisco, CA (Remote)"
                  className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                Job Responsibilities (one per line)
              </label>
              <textarea
                required
                rows={3}
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                placeholder="Architected state engines using React hooks...&#10;Reduced cold start times by 40%..."
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 resize-none font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
                Skills Leveraged (comma-separated)
              </label>
              <input
                type="text"
                value={skillsInput}
                onChange={(e) => setSkillsInput(e.target.value)}
                placeholder="e.g. React, TypeScript, GraphQL"
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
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
                Save Experience
              </button>
            </div>
          </form>
        )}

        <div className="space-y-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="group relative space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="font-serif text-base font-semibold text-charcoal leading-snug">
                    {exp.role}
                  </h3>
                  <p className="font-sans text-sm text-charcoal/60">
                    {exp.company} {exp.location && `• ${exp.location}`}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-charcoal/40 tracking-wider">
                    {exp.period}
                  </span>
                  <button
                    onClick={() => onDeleteExperience(exp.id)}
                    className="font-mono text-[10px] text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                    title="Delete role"
                  >
                    delete
                  </button>
                </div>
              </div>

              {exp.description.length > 0 && (
                <ul className="list-disc list-outside pl-4 space-y-1 text-sm text-charcoal/70 font-sans leading-relaxed">
                  {exp.description.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {exp.skills.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {exp.skills.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[9px] text-charcoal/40 bg-charcoal/5 px-1.5 py-0.5 rounded"
                    >
                      {s.toLowerCase()}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Education & Hobbies Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-charcoal/10">
        <div className="space-y-6">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-charcoal/50" /> Education & Executive Training
            </span>
            <div className="space-y-3 font-sans text-xs text-charcoal/70">
              <div>
                <h4 className="font-serif text-sm font-semibold text-charcoal">BSc Physics with Management Studies</h4>
                <p className="text-charcoal/50">Brunel University, England • 1998</p>
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-charcoal">Executive Education & Business Finance</h4>
                <p className="text-charcoal/50">IMD Business School (2016, 2020) • MIT (2017) • EPFL (2020)</p>
              </div>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-charcoal/50" /> Languages & Personal Hobbies
            </span>
            <div className="space-y-2 text-xs text-charcoal/70 font-sans">
              <p>
                <strong>Languages:</strong> English (Native), German (C1), French (A2)
              </p>
              <p>
                <strong>Hobbies:</strong> Ashtanga Yoga, Alpine Climbing & Bouldering, Music & Theatre
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-4">
            <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-charcoal/50" /> Certifications & Achievements
            </span>
            <div className="space-y-3 font-sans text-xs text-charcoal/70">
              <div>
                <h4 className="font-serif text-sm font-semibold text-charcoal">Google Cloud Digital Leader</h4>
                <p className="text-charcoal/50">Google Cloud • 2025</p>
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold text-charcoal">Certified Agilist (Leading SAFe)</h4>
                <p className="text-charcoal/50">Scaled Agile Academy • 2016</p>
              </div>
              <ul className="list-disc list-outside pl-4 space-y-1 text-charcoal/60 text-[11px] pt-1">
                <li>Digital Achievement of the Year Award recipient.</li>
                <li>Scaled an engineering startup from 3 to 100 people.</li>
                <li>Fostered a bottom-up innovation culture across a 900-person enterprise.</li>
                <li>Directed the international expansion of ERNI to 10 sites.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
