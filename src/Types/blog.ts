export interface Subsection {
  id: number;
  subtitle: string;
  description: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  authorBio: string;
  date: string;
  readTime: string;
  category: string;
  imageUrl: string;
  content: Subsection[];
}
