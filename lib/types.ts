export interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  github: string
  photoUrl: string
  summary: string
  jobTitle: string
}

export interface Experience {
  id: string
  company: string
  position: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  field: string
  startDate: string
  endDate: string
  grade: string
  description: string
}

export interface Skill {
  id: string
  name: string
  level: number
  category: string
}

export interface Language {
  id: string
  name: string
  level: string
}

export interface Project {
  id: string
  name: string
  description: string
  url: string
  technologies: string[]
}

export type TemplateType = 'modern' | 'classic' | 'creative'

export interface CVData {
  id: string
  title: string
  personalInfo: PersonalInfo
  experiences: Experience[]
  education: Education[]
  skills: Skill[]
  languages: Language[]
  projects: Project[]
  template: TemplateType
  primaryColor: string
  createdAt: string
  updatedAt: string
  views: number
  downloads: number
}

export const createEmptyCV = (): CVData => ({
  id: crypto.randomUUID(),
  title: 'Mon CV',
  personalInfo: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    photoUrl: '',
    summary: '',
    jobTitle: '',
  },
  experiences: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  template: 'modern',
  primaryColor: '#7C3AED',
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
  views: 0,
  downloads: 0,
})

export const sampleCV: CVData = {
  id: 'sample-cv-001',
  title: 'CV Marie Dupont',
  personalInfo: {
    firstName: 'Marie',
    lastName: 'Dupont',
    email: 'marie.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    location: 'Paris, France',
    website: 'marie-dupont.dev',
    linkedin: 'linkedin.com/in/marie-dupont',
    github: 'github.com/marie-dupont',
    photoUrl: '',
    summary:
      "Développeuse Full-Stack passionnée avec 5 ans d'expérience dans la création d'applications web modernes. Expertise en React, Node.js et architecture cloud. Motivée par les défis techniques et l'innovation produit.",
    jobTitle: 'Développeuse Full-Stack Senior',
  },
  experiences: [
    {
      id: 'exp-1',
      company: 'TechStartup Paris',
      position: 'Lead Développeuse Full-Stack',
      location: 'Paris, France',
      startDate: '2022-03',
      endDate: '',
      current: true,
      description:
        "Leadership technique d'une équipe de 6 développeurs. Architecture et développement d'une plateforme SaaS B2B traitant 100k+ utilisateurs quotidiens. Mise en place des bonnes pratiques CI/CD et revues de code.",
    },
    {
      id: 'exp-2',
      company: 'Digital Agency Lyon',
      position: 'Développeuse Full-Stack',
      location: 'Lyon, France',
      startDate: '2019-06',
      endDate: '2022-02',
      current: false,
      description:
        "Développement de 15+ applications web pour des clients retail et finance. Intégration d'APIs tierces, optimisation des performances (LCP -40%) et formation de développeurs juniors.",
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'École 42',
      degree: 'Diplôme',
      field: 'Développement Logiciel',
      startDate: '2017-09',
      endDate: '2019-05',
      grade: 'Excellence',
      description: 'Formation intensive en peer-learning. Projets: algorithmes, systèmes, développement web, IA.',
    },
    {
      id: 'edu-2',
      institution: 'Université Paris-Sud',
      degree: 'Licence',
      field: 'Informatique',
      startDate: '2014-09',
      endDate: '2017-06',
      grade: '16/20',
      description: '',
    },
  ],
  skills: [
    { id: 's1', name: 'TypeScript / JavaScript', level: 5, category: 'Langages' },
    { id: 's2', name: 'React.js / Next.js', level: 5, category: 'Frontend' },
    { id: 's3', name: 'Node.js / Express', level: 4, category: 'Backend' },
    { id: 's4', name: 'PostgreSQL / Redis', level: 4, category: 'Bases de données' },
    { id: 's5', name: 'Docker / Kubernetes', level: 3, category: 'DevOps' },
    { id: 's6', name: 'AWS / Vercel', level: 3, category: 'Cloud' },
  ],
  languages: [
    { id: 'l1', name: 'Français', level: 'Langue maternelle' },
    { id: 'l2', name: 'Anglais', level: 'Courant (C1)' },
    { id: 'l3', name: 'Espagnol', level: 'Intermédiaire (B2)' },
  ],
  projects: [
    {
      id: 'p1',
      name: 'TaskFlow AI',
      description: "Application de gestion de tâches intelligente avec suggestions IA et analyse de productivité. 2000+ utilisateurs actifs.",
      url: 'taskflow.app',
      technologies: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Stripe'],
    },
    {
      id: 'p2',
      name: 'OpenCart Dashboard',
      description: 'Dashboard analytics open-source pour e-commerce avec visualisations temps réel.',
      url: 'github.com/marie-dupont/opencart-dashboard',
      technologies: ['React', 'D3.js', 'Node.js', 'MongoDB'],
    },
  ],
  template: 'modern',
  primaryColor: '#7C3AED',
  createdAt: '2024-01-15T10:00:00Z',
  updatedAt: '2024-01-20T14:30:00Z',
  views: 142,
  downloads: 23,
}
