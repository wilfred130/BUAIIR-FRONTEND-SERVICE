export interface NewsItem {
  id: number;
  title: string | null;
  category: string | null;
  date: string | null;
  excerpt: string | null;
  image: string | null;
  createdAt: string | null;
  content: NewsSection[] | null;
}

export interface NewsSection {
  id: number;
  subtitle: string | null;
  description: string | null;
}

export interface NewsFormData {
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
}

// export interface EditNewsPost {
//   id: number;
//   title: string;
//   category: string;
//   date: string;
//   excerpt: string;
//   image: string;
// }
