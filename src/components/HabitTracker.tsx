import React from "react";
import { DailyHabits } from "../types";
import { Check, Flame } from "lucide-react";

interface HabitTrackerProps {
  habits: DailyHabits;
  streak: number;
  onToggleHabit: (key: keyof DailyHabits) => void;
  onResetHabits: () => void;
}

const HABIT_META = [
  {
    key: "meditation" as keyof DailyHabits,
    title: "Morning Meditation",
    desc: "15 minutes of stillness, tuning into respiratory cadence and visceral presence.",
    category: "Mindfulness",
  },
  {
    key: "pranayama" as keyof DailyHabits,
    title: "Pranayama Flow",
    desc: "Nadi Shodhana or Kapalabhati to energize pulmonary tissue and regulate oxygenation.",
    category: "Yoga",
  },
  {
    key: "fingerboard" as keyof DailyHabits,
    title: "Fingerboard Routine",
    desc: "Controlled hangboard load cycles to reinforce tendon tissue structure.",
    category: "Climbing",
  },
  {
    key: "reading" as keyof DailyHabits,
    title: "Philosophy Reading",
    desc: "2-3 pages of primary texts (Stoic, Zen, or existentialist philosophy).",
    category: "Intellectual",
  },
  {
    key: "gripCheck" as keyof DailyHabits,
    title: "Grip/Tendon Strength Check",
    desc: "Assess isometric recruitment capability and forearm structural health.",
    category: "Climbing",
  },
];

export default function HabitTracker({ habits, streak, onToggleHabit, onResetHabits }: HabitTrackerProps) {
  const completedCount = Object.values(habits).filter(Boolean).length;
  const totalCount = Object.keys(habits).length;
  const progressPercent = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {/* Intro section */}
      <div className="space-y-2">
        <h2 className="font-serif text-2xl font-medium text-charcoal">Focus & Discipline Ledger</h2>
        <p className="text-sm text-charcoal/60 leading-relaxed">
          A physical diary checkoff to build systematic daily habits across the somatic and intellectual spectrum. Inspired by simple pen-and-paper ledgers.
        </p>
      </div>

      {/* Main Checklist */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-charcoal/10 pb-2">
          <span className="font-mono text-xs uppercase tracking-wider text-charcoal/40">Daily Objectives</span>
          <button
            onClick={onResetHabits}
            className="font-mono text-xs text-charcoal/40 hover:text-charcoal transition-all cursor-pointer underline underline-offset-4 decoration-charcoal/20 hover:decoration-charcoal"
          >
            reset ledger
          </button>
        </div>

        <div className="divide-y divide-charcoal/5">
          {HABIT_META.map((h) => {
            const isChecked = habits[h.key];
            return (
              <div
                key={h.key}
                onClick={() => onToggleHabit(h.key)}
                className="group flex items-start justify-between py-5 transition-all cursor-pointer hover:bg-charcoal/[0.01] px-2 rounded-lg"
              >
                <div className="space-y-1 pr-6 flex-1">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] text-charcoal/40 uppercase tracking-widest select-none">
                      {h.category}
                    </span>
                    <h4 className={`text-base font-medium transition-all ${isChecked ? "text-charcoal/40 line-through" : "text-charcoal"}`}>
                      {h.title}
                    </h4>
                  </div>
                  <p className={`text-sm transition-all leading-relaxed ${isChecked ? "text-charcoal/30" : "text-charcoal/60"}`}>
                    {h.desc}
                  </p>
                </div>

                <div
                  className={`w-5 h-5 rounded border border-charcoal/30 flex items-center justify-center transition-all mt-1 ${
                    isChecked ? "bg-charcoal border-charcoal text-sand" : "bg-transparent group-hover:border-charcoal"
                  }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5 stroke-[3.5]" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-charcoal/10">
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono text-charcoal/50">
            <span>LEDGER COMPLETION</span>
            <span>{completedCount} / {totalCount} DONE</span>
          </div>
          <div className="h-1 w-full bg-charcoal/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-charcoal transition-all duration-500 rounded-full"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-charcoal/5 flex items-center justify-center text-charcoal">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm font-semibold text-charcoal">{streak} Day Grip Streak</p>
            <p className="text-xs text-charcoal/50">Consecutive systematic checkoffs</p>
          </div>
        </div>
      </div>
    </div>
  );
}
