export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  author: string;
  authorRole?: string;
  date: string;
  readingTime: string;
  category: string;
  targetKeywords: string[];
  status: string; // e.g. "[REVIEW BEFORE PUBLISHING]"
  content: string;
  tableOfContents: Array<{ id: string; title: string; level: number }>;
  relatedSolution: {
    title: string;
    path: string;
    category: string;
    description: string;
  };
}
