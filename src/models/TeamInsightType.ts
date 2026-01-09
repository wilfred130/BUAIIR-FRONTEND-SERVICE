export interface TeamInsight {
  id: number;
  quote: string | null;
  name: string | null;
  role: string | null;
  image: string | null;
  topic: string | null;
}

export interface TeamInsightFormData {
  quote: string;
  name: string;
  role: string;
  image: string;
  topic: string;
}
