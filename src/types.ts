export type IllustrationKey =
  | 'consultation'
  | 'vaccination'
  | 'surgery'
  | 'diagnostics'
  | 'dental'
  | 'nutrition'
  | 'senior'
  | 'emergency'
  | 'checkup';

export interface VeterinaryService {
  slug: string;
  indexNumber: string;
  title: string;
  shortTag: string;
  summary: string;
  clinicalFocus: string;
  duration: string;
  equipment: string[];
  whatToExpect: string[];
  idealFor: string;
  illustration: IllustrationKey;
  imageUrl?: string;
}

export interface VeterinarianProfile {
  slug: string;
  name: string;
  credentials: string;
  role: string;
  specialization: string;
  experienceYears: string;
  languages: string[];
  shortBio: string;
  fullBio: string[];
  clinicalInterests: string[];
  educationSummary: string;
  consultationDays: string;
  imageUrl?: string;
  portraitTone: 'teal' | 'sage' | 'aqua' | 'sand';
}

export interface FacilitySpace {
  id: string;
  index: string;
  name: string;
  zone: string;
  description: string;
  clinicalSpecs: string[];
  imageUrl?: string;
  accentTone: 'teal' | 'sage' | 'aqua' | 'butter';
}

export interface JourneyStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  detailNote: string;
}

export interface PatientStory {
  id: string;
  petName: string;
  species: string;
  guardianName: string;
  department: string;
  outcomeSummary: string;
  story: string;
  attendingDoctor: string;
}

export type JournalCategory =
  | 'Dog Health'
  | 'Cat Health'
  | 'Pet Nutrition'
  | 'Vaccination'
  | 'Preventive Healthcare'
  | 'Common Pet Health Conditions'
  | 'Senior Pet Care'
  | 'Veterinary Advice';

export interface JournalArticle {
  slug: string;
  title: string;
  category: JournalCategory;
  authorName: string;
  authorCredentials: string;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  bodyParagraphs: string[];
  keyTakeaways: string[];
  imageUrl?: string;
}

export interface FaqItem {
  id: string;
  category: 'Appointments' | 'Surgery & Safety' | 'Diagnostics' | 'Emergency Care' | 'Wellness';
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Architecture' | 'Clinical Care' | 'Diagnostics' | 'Patients';
  caption: string;
  imageUrl?: string;
  aspect: 'wide' | 'portrait' | 'square';
}
