export interface Section {
  id: number;
  subtitle: string | null;
  description: string | null;
}

export interface SectionFormData {
  subtitle: string;
  description: string;
}
