export interface NavItem {
  label: string
  href: string
}

export interface Stat {
  value: string
  label: string
}

export const profile = {
  name: 'Aditya Chaudhary',
  role: 'Software Developer',
  location: 'Baghpat, Uttar Pradesh, India',
  email: 'adityachaudhary.dev@gmail.com',
  availability: 'Open to software developer, full-stack & data analyst roles',
  github: 'https://github.com/chaudharyadityaa',
  linkedin: 'https://www.linkedin.com/in/adityachaudhary01/',
  intro:
    "Hi, I'm Aditya, a software developer. I build across the stack, from Spring Boot services and PostgreSQL to React interfaces and SQL-driven dashboards, and I ship what I build.",
} as const

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const stats: Stat[] = [
  { value: '490+', label: 'automated tests' },
  { value: '2', label: 'live deployments' },
  { value: '7 mo', label: 'Capgemini internship' },
]