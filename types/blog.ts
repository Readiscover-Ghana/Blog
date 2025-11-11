export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: string;
  category: string;
  tags: string[];
  featuredImage?: string;
  publishedAt: string;
  updatedAt: string;
  status: 'draft' | 'published';
}

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
}
