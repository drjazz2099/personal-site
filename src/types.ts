export interface ClimbingLog {
  id: string;
  date: string;
  grade: string; // e.g. "V3", "V6"
  style: string; // e.g. "Crimps", "Slopers", "Dyno", "Overhang", "Slab"
  status: "Flash" | "Redpoint" | "Project" | "Attempt";
  location: string;
  notes: string;
}

export interface YogaLog {
  id: string;
  date: string;
  duration: number; // in minutes
  style: string; // e.g. "Ashtanga", "Vinyasa", "Yin", "Hatha", "Pranayama"
  intention: string; // e.g. "Spinal decompression", "Balance", "Hip Openers"
  completedPoses: string[];
  notes: string;
}

export interface ReadingHighlight {
  id: string;
  date: string;
  bookTitle: string;
  author: string;
  quote: string;
  reflection: string;
}

export interface DailyHabits {
  meditation: boolean;
  pranayama: boolean;
  fingerboard: boolean;
  reading: boolean;
  gripCheck: boolean;
}

export interface AISynthesis {
  synthesis: string;
  philosophyQuote: {
    quote: string;
    author: string;
  };
  actionablePrompt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  url?: string;
  github?: string;
  featured: boolean;
  date: string;
  image?: string;
}

export interface CVExperience {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  description: string[];
  skills: string[];
}

export interface Writing {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  tags: string[];
  url: string;
  readTime: string;
  hidden?: boolean;
  image?: string;
}

