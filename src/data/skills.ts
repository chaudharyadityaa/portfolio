export type SkillIcon =
  | 'languages'
  | 'backend'
  | 'architecture'
  | 'frontend'
  | 'data'
  | 'security'
  | 'testing'
  | 'cloud'
  | 'tools'

export interface SkillGroup {
  icon: SkillIcon
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    icon: 'languages',
    title: 'Languages',
    items: ['Java 21', 'JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    icon: 'backend',
    title: 'Backend & APIs',
    items: [
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Hibernate',
      'REST API Design',
      'OpenAPI / Swagger',
      'Node.js',
      'Express',
      'JDBC',
    ],
  },
  {
    icon: 'architecture',
    title: 'Architecture',
    items: [
      'Microservices',
      'API Gateway',
      'Eureka Service Discovery',
      'Spring Cloud Config',
      'Apache Kafka',
      'Redis',
      'Caching',
      'Idempotent APIs',
      'Concurrency Control',
    ],
  },
  {
    icon: 'frontend',
    title: 'Frontend',
    items: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'React Router',
      'Axios',
      'GSAP',
      'Three.js',
      'Accessibility (WCAG, ARIA)',
      'React Native',
    ],
  },
  {
    icon: 'data',
    title: 'Data & Databases',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'SQL Aggregations',
      'Database Design',
      'Indexing',
      'Transactions',
      'Flyway Migrations',
    ],
  },
  {
    icon: 'security',
    title: 'Security',
    items: [
      'Spring Security',
      'JWT Authentication',
      'Role-Based Access Control',
      'BCrypt',
      'CORS',
      'Rate Limiting (Bucket4j)',
      'Security Headers',
    ],
  },
  {
    icon: 'testing',
    title: 'Testing',
    items: [
      'JUnit 5',
      'Mockito',
      'Spring MockMvc',
      'Testcontainers',
      'Vitest',
      'React Testing Library',
      'axe-core',
      'Integration Testing',
    ],
  },
  {
    icon: 'cloud',
    title: 'DevOps & Cloud',
    items: [
      'Docker',
      'Docker Compose',
      'GitHub Actions',
      'SonarQube',
      'AWS',
      'Render',
      'Neon',
      'Cloudflare Pages',
      'Netlify',
      'Vercel',
      'Railway',
    ],
  },
  {
    icon: 'tools',
    title: 'Tools & Practices',
    items: [
      'Git',
      'GitHub',
      'Maven',
      'Postman',
      'Agile / Scrum',
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
    ],
  },
]