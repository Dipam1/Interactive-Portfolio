export interface ContactInfo {
  phone: string;
  email: string;
  linkedin: string;
  linkedinUrl: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  university: string;
  location: string;
}

export interface CertificationItem {
  name: string;
  issuer?: string;
  date?: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  contact: ContactInfo;
  summary: string;
  skills: SkillCategory[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export interface WindowState {
  id: string;
  zIndex: number;
  isOpen: boolean;
  default: {
    x: number;
    y: number;
    width: number | string;
    height: number | string;
  };
}
