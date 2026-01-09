export interface TeamMember {
  id: number;
  name: string;
  role: string;
  image: string | null;
  bio: string | null;
  expertise: string[] | null;
  linkedin: string | null;
  twitter: string | null;
  email: string | null;
}

export interface TeamFormData {
  name: string;
  role: string;
  image: string;
  bio: string;
  expertise: string;
  linkedin: string;
  twitter: string;
  email: string;
}
