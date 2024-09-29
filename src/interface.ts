export interface CVFormDataSections {
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  languages: Language[];
  volunteerWork: VolunteerWork[];
  publications: Publication[];
  references: Reference[];
}

export interface CVFormData extends CVFormDataSections {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  skills: string;
}

export interface Experience {
  company: string;
  role: string;
  description: string;
  from: string;
  to: string;
}

export interface Education {
  institution: string;
  degree: string;
  from: string;
  to: string;
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface VolunteerWork {
  organization: string;
  role: string;
  description: string;
  from: string;
  to: string;
}

export interface Publication {
  title: string;
  description: string;
  date: string;
}

export interface Reference {
  name: string;
  relationship: string;
  email: string;
  phone: string;
}
