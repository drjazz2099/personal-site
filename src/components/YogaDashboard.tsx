import React from "react";
import { BookOpen, ExternalLink } from "lucide-react";

const ARTICLES = [
  {
    title: "You are what you practice",
    url: "https://medium.com/@jazz.kang/you-are-what-you-practice-f8ab582a7f65",
    excerpt: "Your physical body and neural pathways are a direct result of your repetitive movements. What you feed your system through daily asana and somatic flow determines the container of your consciousness.",
    readTime: "4 min read",
    tags: ["Ashtanga", "Neuroplasticity", "Movement Habit"]
  },
  {
    title: "You are how you practice",
    url: "https://medium.com/@jazz.kang/you-are-how-you-practice-6866a460f0be",
    excerpt: "It is not about the complexity of the pose, but the quality of your attention within it. Practicing with force breeds tension, while practicing with stability (sthira) and ease (sukha) breeds somatic freedom.",
    readTime: "5 min read",
    tags: ["Mindfulness", "Sthira Sukha", "Attention"]
  },
  {
    title: "You are why you practice",
    url: "https://medium.com/@jazz.kang/you-are-why-you-practice-c8f6b99ab646",
    excerpt: "Connecting movement back to its deepest intention. Whether balancing the physical strain of climbing or seeking psychological grounding, the underlying 'why' of your practice dictates its ultimate fruits.",
    readTime: "6 min read",
    tags: ["Intention", "Sankalpa", "Self-Inquiry"]
  }
];

export default function YogaDashboard() {
  return (
    <div className="space-y-12 max-w-3xl mx-auto py-4">
      {/* Reflections on Practice (Articles) */}
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-lg font-medium text-charcoal flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-charcoal/70" /> Reflections on Practice
          </h3>
          <span className="font-mono text-[10px] text-charcoal/40 uppercase tracking-widest">
            Medium Series
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {ARTICLES.map((article, idx) => (
            <div 
              key={idx} 
              className="group relative p-5 rounded-lg border border-charcoal/5 bg-charcoal/[0.01] hover:bg-charcoal/[0.02] hover:border-charcoal/15 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-serif text-base font-semibold text-charcoal group-hover:text-charcoal/80 transition-colors">
                    <a 
                      href={article.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="flex items-center gap-1.5 focus:outline-none"
                    >
                      {article.title}
                      <ExternalLink className="w-3.5 h-3.5 text-charcoal/30 group-hover:text-charcoal/60 transition-colors" />
                    </a>
                  </h4>
                  <span className="font-mono text-[9px] text-charcoal/40 bg-charcoal/5 px-2 py-0.5 rounded whitespace-nowrap">
                    {article.readTime}
                  </span>
                </div>

                <p className="text-sm text-charcoal/70 leading-relaxed font-sans">
                  {article.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {article.tags.map((tag) => (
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
      </div>
    </div>
  );
}
