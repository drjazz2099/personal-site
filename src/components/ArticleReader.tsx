import React from "react";
import { ArrowLeft } from "lucide-react";
import blogContent from "../data/blog-content.json";
import { Writing } from "../types";

interface ArticleReaderProps {
  article: Writing;
  onBack: () => void;
}

export default function ArticleReader({ article, onBack }: ArticleReaderProps) {
  const contentHtml = (blogContent as Record<string, string>)[article.id] || "";

  return (
    <div className="space-y-8 max-w-3xl mx-auto py-6 font-sans">
      {/* Back button */}
      <button
        onClick={onBack}
        className="font-mono text-[10px] text-charcoal/50 hover:text-charcoal transition-colors flex items-center gap-1.5 uppercase tracking-widest cursor-pointer group"
      >
        <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" /> Back to Dashboard
      </button>

      {/* Article Header */}
      <div className="space-y-4 border-b border-charcoal/10 pb-6">
        <h1 className="font-serif text-3xl font-medium tracking-tight text-charcoal leading-tight">
          {article.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-charcoal/50 font-mono text-[10px]">
          <span>By {article.author}</span>
          <span>•</span>
          <span>{article.date}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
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

      {/* Article Title Image */}
      {article.image && (
        <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-charcoal/10 bg-charcoal/[0.02] shadow-sm">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Article Body */}
      {contentHtml ? (
        <div
          className="blog-content prose"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      ) : (
        <p className="text-sm text-charcoal/40 italic">
          Content for this article could not be loaded.
        </p>
      )}
    </div>
  );
}
