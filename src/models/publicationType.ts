export interface Publication {
  id: number;
  title: string | null;
  authors: string | null;
  journal: string | null;
  year: number | null;
  type: string | null;
  abstract: string | null;
  doi: string | null;
}

export interface PublicationFormData {
  title: string;
  authors: string;
  journal: string;
  year: number;
  abstract: string;
  doi: string;
}
