import React, { useState } from "react";
import { ReadingHighlight } from "../types";
import { Trash, Quote } from "lucide-react";

interface PhilosophyDashboardProps {
  highlights: ReadingHighlight[];
  onAddHighlight: (hl: ReadingHighlight) => void;
  onDeleteHighlight: (id: string) => void;
}

export default function PhilosophyDashboard({
  highlights,
  onAddHighlight,
  onDeleteHighlight,
}: PhilosophyDashboardProps) {
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [quote, setQuote] = useState("");
  const [reflection, setReflection] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookTitle.trim() || !quote.trim()) return;

    const newHl: ReadingHighlight = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      bookTitle,
      author,
      quote,
      reflection,
    };

    onAddHighlight(newHl);
    setBookTitle("");
    setAuthor("");
    setQuote("");
    setReflection("");
  };

  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {/* Log Form */}
      <div className="space-y-6">
        <h3 className="font-serif text-lg font-medium text-charcoal">Log Reading Highlight</h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Book Title</label>
              <input
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                placeholder="e.g., Meditations"
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="e.g., Marcus Aurelius"
                className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Extract Passage / Quote</label>
            <input
              type="text"
              value={quote}
              onChange={(e) => setQuote(e.target.value)}
              placeholder="What did you read? Describe the essential quote..."
              className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
            />
          </div>

          <div className="space-y-1">
            <label className="block font-mono text-xs text-charcoal/40 uppercase tracking-widest">Grounded Synthesis</label>
            <input
              type="text"
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="How does this align with physical grit, balance, or presence?"
              className="w-full text-sm bg-transparent border-b border-charcoal/20 focus:border-charcoal py-1.5 focus:outline-none placeholder:text-charcoal/30 font-medium"
            />
          </div>

          <button
            type="submit"
            className="bg-charcoal text-sand text-xs font-mono uppercase tracking-widest px-6 py-2.5 rounded hover:bg-charcoal/95 transition-all cursor-pointer"
          >
            + log highlight
          </button>
        </form>
      </div>

      {/* Highlights List */}
      <div className="space-y-6 pt-8 border-t border-charcoal/10">
        <h3 className="font-serif text-lg font-medium text-charcoal">Reading & Reflection Logs</h3>

        {highlights.length === 0 ? (
          <p className="text-sm text-charcoal/40 italic py-6">No quotes or reflections logged yet.</p>
        ) : (
          <div className="divide-y divide-charcoal/5">
            {highlights.map((hl) => (
              <div key={hl.id} className="py-5 group flex justify-between items-start gap-4">
                <div className="space-y-3 flex-1">
                  <div className="flex items-baseline gap-2">
                    <Quote className="w-3.5 h-3.5 text-charcoal/30 inline-block mr-1" />
                    <span className="font-serif text-base font-semibold text-charcoal">{hl.bookTitle}</span>
                    {hl.author && <span className="text-xs text-charcoal/50">by {hl.author}</span>}
                    <span className="font-mono text-[10px] text-charcoal/30 ml-auto">{hl.date}</span>
                  </div>

                  <p className="text-sm italic text-charcoal/80 border-l border-charcoal/20 pl-4 leading-relaxed bg-charcoal/[0.01] py-1">
                    "{hl.quote}"
                  </p>

                  {hl.reflection && (
                    <div className="space-y-1">
                      <h4 className="font-mono text-[9px] uppercase tracking-widest text-charcoal/40">Grounded Synthesis</h4>
                      <p className="text-sm text-charcoal/70 leading-relaxed font-sans">{hl.reflection}</p>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => onDeleteHighlight(hl.id)}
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
