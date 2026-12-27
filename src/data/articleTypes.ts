export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'formula'; title?: string; lines: string[]; note?: string }
  | { type: 'example'; title: string; problem: string; steps: string[]; answer: string; tryExpr?: string }
  | { type: 'callout'; title: string; text: string }
  | { type: 'link'; label: string; to: string; description: string };

export interface Article {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  relatedSlugs: string[];
  blocks: ArticleBlock[];
}
