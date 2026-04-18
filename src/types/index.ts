export interface Skill {
  name: string
  level: "Beginner" | "Intermediate" | "Advanced"
}

export interface SkillCategory {
  category: string
  skills: Skill[]
}

export interface Certification {
  title: string
  issuer: string
  date: string
  link?: string
  image?: string
}

export interface Project {
  title: string
  year: string
  company: string
  description: string
  techStack: string[]
}

export interface BlogPost {
  title: string
  description: string
  date: string
  slug: string
  tags: string[]
  content: string
}
