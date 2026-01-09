export interface Project {
  id: number;
  title: string;
  excerpt: string | null;
  category: string | null;
  description: string | null;
  readtime: string | null;
  author: string | null;
  imageUrl: string | null;
}

export interface ProjectFormData {
  title: string;
  excerpt: string;
  category: string;
  description: string;
  readtime: string;
  author: string;
  imageUrl: string;
}
