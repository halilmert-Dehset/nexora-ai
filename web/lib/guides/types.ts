export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  table?: GuideTable;
  callout?: {
    title: string;
    body: string;
  };
}

export interface GuideArticle {
  slug: string;
  title: string;
  metaDescription: string;
  category: string;
  readTimeMinutes: number;
  publishedDate: string;
  updatedDate: string;
  author: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  relatedTool: {
    name: string;
    href: string;
    description: string;
  };
  relatedGuideSlugs: string[];
}
