export type SectionId =
  | 'home'
  | 'about'
  | 'experience'
  | 'education'
  | 'teaching'
  | 'research'
  | 'publications'
  | 'projects'
  | 'achievements'
  | 'certifications'
  | 'contact';

export interface NavSectionItem {
  id: SectionId;
  index: string;
  label: string;
}

export interface ProfessorProfile {
  monogram: string;
  brandTitle: string;
  editionLabel: string;
  namePlaceholder: string;
  designationPlaceholder: string;
  affiliationPlaceholder: string;
  missionStatement: string;
  portraitCaption: string;
  statBadges: {
    label: string;
    value: string;
  }[];
  biography: string[];
  philosophyQuote: string;
  philosophySource: string;
  careerOverview: {
    label: string;
    value: string;
  }[];
  coreExpertise: string[];
  specializations: {
    index: string;
    title: string;
    description: string;
  }[];
}

export interface Experience {
  id: string;
  institution: string;
  designation: string;
  department: string;
  duration: string;
  location: string;
  responsibilities: string[];
  contributions: string[];
}

export interface Education {
  id: string;
  degree: string;
  university: string;
  specialization: string;
  graduationYear: string;
  location: string;
  milestones: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  category: 'Core' | 'Graduate' | 'Seminar' | 'Applied';
  level: string;
  semester: string;
  program: string;
  methodology: string;
  outcomes: string[];
  description: string;
}

export interface ResearchPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  focusAreas: string[];
  grantPlaceholder: string;
}

export type PublicationCategory =
  | 'All'
  | 'Journals'
  | 'Conferences'
  | 'Books'
  | 'Book Chapters';

export interface Publication {
  id: string;
  category: Exclude<PublicationCategory, 'All'>;
  title: string;
  authors: string;
  venue: string;
  year: string;
  doi: string;
  identifier: string;
  abstractPreview: string;
  citationAPA: string;
  citationBibTeX: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  period: string;
  size: 'featured' | 'wide' | 'compact';
  thumbnail: string;
  thumbnailAlt: string;
  description: string;
  methodologyTags: string[];
  demoPlaceholder: string;
  repoPlaceholder: string;
}

export interface Achievement {
  id: string;
  index: string;
  title: string;
  organization: string;
  year: string;
  category: string;
  description: string;
  citationRef: string;
  motif: 'laurel' | 'seal' | 'quill' | 'prism';
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  category: string;
  credentialId: string;
  summary: string;
}

export interface ContactProfile {
  id: string;
  label: string;
  handle: string;
  description: string;
}
