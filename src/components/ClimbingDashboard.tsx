import React, { useState } from "react";
import { ClimbingLog } from "../types";
import { Plus, Trash, MapPin } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

interface ClimbingDashboardProps {
  logs: ClimbingLog[];
  onAddLog: (log: ClimbingLog) => void;
  onDeleteLog: (id: string) => void;
}

const GRADES = ["V0", "V1", "V2", "V3", "V4", "V5", "V6", "V7", "V8", "V9", "V10+"];
const STYLES = ["Crimps", "Slopers", "Dyno", "Overhang", "Slab", "Technical", "Compression"];
const STATUSES = ["Flash", "Redpoint", "Project", "Attempt"] as const;

export default function ClimbingDashboard({ logs, onAddLog, onDeleteLog }: ClimbingDashboardProps) {
  const [grade, setGrade] = useState("V3");
  const [style, setStyle] = useState("Crimps");
  const [status, setStatus] = useState<"Flash" | "Redpoint" | "Project" | "Attempt">("Redpoint");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!location.trim()) return;

    const newLog: ClimbingLog = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      grade,
      style,
      status,
      location,
      notes,
    };

    onAddLog(newLog);
    setLocation("");
    setNotes("");
  };

  const gradeToValue = (vGrade: string) => {
    if (vGrade.includes("V")) {
      const num = parseInt(vGrade.replace("V", "").replace("+", ""));
      return isNaN(num) ? 0 : num;
    }
    return 0;
  };

  const chartData = logs
    .slice()
    .reverse()
    .map((log) => ({
      date: log.date,
      gradeVal: gradeToValue(log.grade),
      gradeLabel: log.grade,
      status: log.status,
    }));

  const filteredLogs = logs.filter((log) => {
    if (activeFilter === "All") return true;
    return log.style === activeFilter;
  });

  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {/* Intro section */}
      <div className="space-y-2">
        <h2 className="font-serif text-2xl font-medium text-charcoal">Climbing & Bouldering Logs</h2>
        <p className="text-sm text-charcoal/60 leading-relaxed">
          Documenting tactile exploration of stone, movement sequences, and structural resilience. Beautifully raw physical feedback.
        </p>
      </div>

      {/* Grid: Graph and inline Stats */}
      {logs.length > 0 && (
        <div className="space-y-4 pt-4">
          <div className="flex justify-between items-baseline border-b border-charcoal/10 pb-2">
            <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40">Grit Progression Curve</span>
            <div className="flex gap-4 font-mono text-xs text-charcoal/50">
              <span>peak: V{Math.max(...logs.map((l) => gradeToValue(l.grade)))}</span>
              <span>sessions: {logs.length}</span>
            </div>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 5 }}>
                <XAxis dataKey="date" tick={{ fill: "rgba(43, 45, 47, 0.4)", fontSize: 10, fontFamily: "monospace" }} axisLine={false} tickLine={false} />
                <YAxis
                  domain={[0, "auto"]}
                  tickFormatter={(v) => `V${v}`}
                  tick={{ fill: "rgba(43, 45, 47, 0.4)", fontSize: 10, fontFamily: "monospace" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#FAF8F5",
                    borderColor: "rgba(43, 45, 47, 0.1)",
                    borderRadius: "4px",
                    fontFamily: "monospace",
                    fontSize: "11px",
                  }}
                  labelStyle={{ color: "#2B2D2F", fontWeight: 600 }}
                />
                <Line
                  type="monotone"
                  dataKey="gradeVal"
                  stroke="#2B2D2F"
                  strokeWidth={1.5}
                  dot={{ r: 2.5, stroke: "#2B2D2F", fill: "#FAF8F5", strokeWidth: 1.5 }}
                  activeDot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Record Session Block */}
      <div className="space-y-6 pt-4 border-t border-charcoal/10">
        <h3 className="font-serif text-lg font-medium text-charcoal">Record a Boulder Session</h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Grade</label>
              <select
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none cursor-pointer font-medium"
              >
                {GRADES.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none cursor-pointer font-medium"
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Joshua Tree, Cave Route"
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Outcome</label>
              <div className="flex flex-wrap gap-2 pt-1">
                {STATUSES.map((s) => {
                  const isSelected = status === s;
                  return (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setStatus(s)}
                      className={`px-2.5 py-0.5 rounded text-xs transition-all font-mono ${
                        isSelected
                          ? "bg-charcoal text-sand font-medium"
                          : "bg-charcoal/5 hover:bg-charcoal/10 text-charcoal/60"
                      }`}
                    >
                      {s.toLowerCase()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Beta Notes</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Describe sequences, tension adjustments, friction notes..."
              className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
            />
          </div>

          <button
            type="submit"
            className="bg-charcoal text-sand text-xs font-mono uppercase tracking-widest px-6 py-2.5 rounded hover:bg-charcoal/95 transition-all cursor-pointer"
          >
            + log session
          </button>
        </form>
      </div>

      {/* History and Filtering */}
      <div className="space-y-6 pt-8 border-t border-charcoal/10">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
          <h3 className="font-serif text-lg font-medium text-charcoal">Session History</h3>

          {/* Simple Text Filters like Lee Rob or Paco */}
          <div className="flex flex-wrap gap-2 font-mono text-[11px] text-charcoal/50">
            {["All", ...STYLES].map((s) => {
              const isActive = activeFilter === s;
              return (
                <button
                  key={s}
                  onClick={() => setActiveFilter(s)}
                  className={`transition-all hover:text-charcoal cursor-pointer ${
                    isActive ? "text-charcoal font-bold underline underline-offset-4" : ""
                  }`}
                >
                  {s.toLowerCase()}
                </button>
              );
            })}
          </div>
        </div>

        {filteredLogs.length === 0 ? (
          <p className="text-sm text-charcoal/40 italic py-6">No sessions recorded matching this filter.</p>
        ) : (
          <div className="divide-y divide-charcoal/5">
            {filteredLogs.map((log) => (
              <div key={log.id} className="py-4 group flex justify-between items-start gap-4">
                <div className="space-y-1 flex-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-mono text-sm font-semibold text-charcoal">{log.grade}</span>
                    <span className="font-mono text-xs text-charcoal/40 uppercase tracking-widest">{log.style.toLowerCase()}</span>
                    <span className="font-mono text-[10px] text-charcoal/40">• {log.status.toLowerCase()}</span>
                    <span className="font-mono text-[10px] text-charcoal/30 ml-auto flex items-center gap-1">
                      <MapPin className="w-3 h-3 stroke-[1.5]" /> {log.location.toLowerCase()}
                    </span>
                  </div>
                  <p className="text-sm text-charcoal/80 leading-relaxed">{log.notes}</p>
                  <p className="font-mono text-[10px] text-charcoal/30">{log.date}</p>
                </div>

                <button
                  onClick={() => onDeleteLog(log.id)}
                  className="p-1 text-charcoal/30 hover:text-charcoal transition-all opacity-0 group-hover:opacity-100"
                  title="Delete"
                >
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
