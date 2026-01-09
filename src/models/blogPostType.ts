export interface BlogPost {
  id: number;
  title: string;
  excerpt: string | null;
  content: BlogSection[] | null;
  author: string | null;
  authorBio: string | null;
  date: string | null;
  readTime: string | null;
  category: string | null;
  imageUrl: string | null;
}

export interface BlogSection {
  id: number;
  subtitle: string;
  description: string;
}

export interface BlogFormData {
  title: string;
  excerpt: string;
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl: string;
}

export interface EditBlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl: string;
}
