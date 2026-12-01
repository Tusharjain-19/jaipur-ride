export interface BlogSectionTable {
  headers: string[];
  rows: string[][];
}

export interface BlogSection {
  id: string;
  heading: string;
  headingHi?: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogSectionTable;
}

export interface BlogFaq {
  question: string;
  answer: string;
}

export type BlogCategory =
  | "Orange Line Phase 2"
  | "2026 Metro News"
  | "Pink Line & Extensions"
  | "Stations & GEO"
  | "Tourism & Heritage"
  | "Fares & Timings"
  | "AEO & Voice Guide";

export interface BlogArticle {
  slug: string;
  title: string;
  titleHi: string;
  description: string;
  category: BlogCategory;
  schemaType: "BlogPosting" | "NewsArticle";
  publishedAt: string;
  updatedAt: string;
  author: string;
  tags: string[];
  keywords: string[];
  answerFirstTitle: string;
  answerFirstContent: string;
  highlightStat?: string;
  sections: BlogSection[];
  faqs: BlogFaq[];
  wordCount: number;
  readTimeMinutes: number;
}

export function countArticleWords(article: Omit<BlogArticle, "wordCount" | "readTimeMinutes">): {
  wordCount: number;
  readTimeMinutes: number;
} {
  let text = `${article.title} ${article.description} ${article.answerFirstTitle} ${article.answerFirstContent} `;
  for (const sec of article.sections) {
    text += `${sec.heading} ${sec.paragraphs.join(" ")} `;
    if (sec.bullets) text += `${sec.bullets.join(" ")} `;
    if (sec.table) {
      text += `${sec.table.headers.join(" ")} `;
      for (const row of sec.table.rows) {
        text += `${row.join(" ")} `;
      }
    }
  }
  for (const faq of article.faqs) {
    text += `${faq.question} ${faq.answer} `;
  }
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return {
    wordCount: words,
    readTimeMinutes: Math.max(1, Math.round(words / 220)),
  };
}
