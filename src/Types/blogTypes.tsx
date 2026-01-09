export interface BlogSection {
  id: number;
  subtitle: string;
  description: string;
}

export interface BlogPostType {
  id: number;
  title: string;
  excerpt: string;
  content: BlogSection[];
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl: string;
}

export interface NewsPostType {
  id: number;
  title: string;
  excerpt: string;
  content: BlogSection[];
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}
