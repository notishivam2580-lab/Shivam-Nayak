export interface Project {
  id: string;
  title: string;
  category: 'HR ANALYTICS' | 'FINANCIAL MODELING' | 'BI DASHBOARDS' | 'EXPLORATORY EDA' | 'DATA STORYTELLING' | 'SQL & DATABASE' | string;
  image: string;
  imagePosition?: string;
  description: string;
  longDescription: string;
  tags: string[];
  year: string;
  client: string;
  role: string;
  demoUrl?: string;
  githubUrl?: string;
  metrics?: string;
}

export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  deliverables: string[];
  timeline: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
  details: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
}

export interface TechTool {
  name: string;
  category: string;
  proficiency: string;
  iconSvg?: string;
}

export interface StatItem {
  value: string;
  number: number;
  suffix: string;
  label: string;
}
