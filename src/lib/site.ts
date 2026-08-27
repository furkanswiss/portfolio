import cloudComputingCertificate from '@/assets/certificates/cloud-computing.jpg'
import gitGithubCertificate from '@/assets/certificates/git-github.jpg'
import htmlCssJsCertificate from '@/assets/certificates/html-css-js.jpg'
import softwareEngineeringCertificate from '@/assets/certificates/software-engineering.jpg'
import awsIcon from '@/assets/icons/aws.svg?no-inline'
import cssIcon from '@/assets/icons/css.svg?no-inline'
import dockerIcon from '@/assets/icons/docker.svg?no-inline'
import htmlIcon from '@/assets/icons/html.svg?no-inline'
import javaIcon from '@/assets/icons/java.svg?no-inline'
import jsIcon from '@/assets/icons/js.svg?no-inline'
import laravelIcon from '@/assets/icons/laravel.svg?no-inline'
import mongodbIcon from '@/assets/icons/mongodb.svg?no-inline'
import mysqlIcon from '@/assets/icons/mysql.svg?no-inline'
import nodejsIcon from '@/assets/icons/nodejs.svg?no-inline'
import phpIcon from '@/assets/icons/php.svg?no-inline'
import pythonIcon from '@/assets/icons/python.svg?no-inline'
import reactIcon from '@/assets/icons/react.svg?no-inline'
import tailwindIcon from '@/assets/icons/tailwind.svg?no-inline'
import tsIcon from '@/assets/icons/ts.svg?no-inline'
import viteIcon from '@/assets/icons/vite.svg?no-inline'

/**
 * Company logos live in `src/assets/companies` and are matched by file name:
 * an experience entry with `slug: 'makro-key'` picks up
 * `makro-key.png|jpg|jpeg|webp|svg`. Entries without a matching file fall
 * back to an initials placeholder.
 */
const companyLogos = import.meta.glob<string>(
  '../assets/companies/*.{png,jpg,jpeg,webp,svg}',
  { eager: true, query: '?no-inline', import: 'default' }
)
function companyLogo(slug: string): string | undefined {
  const entry = Object.entries(companyLogos).find(
    ([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === slug
  )
  return entry?.[1]
}

export type Certificate = {
  title: string
  issuer: string
  year: string
  /** Preview rendered from the certificate PDF in `src/assets/certificates`. */
  image?: string
  href?: string
}

export const certificates: Certificate[] = [
  {
    title: 'Introduction to HTML, CSS, & JavaScript',
    issuer: 'IBM',
    year: '2026',
    image: htmlCssJsCertificate,
    href: 'https://coursera.org/share/1359778cbc8a09d6583a47bc747e1de7',
  },
  {
    title: 'Getting Started with Git and GitHub',
    issuer: 'IBM',
    year: '2026',
    image: gitGithubCertificate,
    href: 'https://coursera.org/share/e1d1751779223a9b1f4a9b357205c936',
  },
  {
    title: 'Introduction to Cloud Computing',
    issuer: 'IBM',
    year: '2026',
    image: cloudComputingCertificate,
    href: 'https://coursera.org/share/d4a178290268e627292f4d8b748a0957',
  },
  {
    title: 'Introduction to Software Engineering',
    issuer: 'IBM',
    year: '2026',
    image: softwareEngineeringCertificate,
    href: 'https://coursera.org/share/8b84d20b16178f14afc654e8fd79eee1',
  },
]

export type TechItem = {
  name: string
  /** Icon downloaded from https://skillicons.dev and served from `src/assets/icons`. */
  icon: string
}

export type TechCategory = {
  name: string
  items: TechItem[]
}

export const techStack: TechCategory[] = [
  {
    name: 'Languages',
    items: [
      { name: 'Python', icon: pythonIcon },
      { name: 'Java', icon: javaIcon },
      { name: 'JavaScript', icon: jsIcon },
      { name: 'TypeScript', icon: tsIcon },
    ],
  },
  {
    name: 'Backend & Database',
    items: [
      { name: 'Node.js', icon: nodejsIcon },
      { name: 'PHP', icon: phpIcon },
      { name: 'Laravel', icon: laravelIcon },
      { name: 'MySQL', icon: mysqlIcon },
      { name: 'MongoDB', icon: mongodbIcon },
    ],
  },
  {
    name: 'Frontend',
    items: [
      { name: 'React', icon: reactIcon },
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
      { name: 'Tailwind CSS', icon: tailwindIcon },
      { name: 'Vite', icon: viteIcon },
    ],
  },
  {
    name: 'Cloud / DevOps',
    items: [
      { name: 'Docker', icon: dockerIcon },
      { name: 'AWS', icon: awsIcon },
    ],
  },
]

/** Reuse the tech stack icons anywhere a technology is referenced by name. */
const techIconMap = new Map<string, string>()
for (const category of techStack) {
  for (const item of category.items) {
    const key = item.name.toLowerCase()
    techIconMap.set(key, item.icon)
    techIconMap.set(key.replace(/\./g, ''), item.icon)
  }
}

export function getTechIcon(name: string): string | undefined {
  const key = name.toLowerCase()
  return techIconMap.get(key) ?? techIconMap.get(key.replace(/\./g, ''))
}

/**
 * `startDate` / `endDate` use `'YYYY-MM'`. Omit `endDate` for a role that is
 * still ongoing — it will render as "Present" and the duration will be
 * calculated up to today automatically.
 */
export type ExperienceItem = {
  slug: string
  company: string
  role: string
  employmentType: string
  startDate: string
  endDate?: string
  /** Each string becomes one bullet point. */
  summary: string[]
  techStack: string[]
  logo?: string
}

export const experience: ExperienceItem[] = [
  {
    slug: 'makro-key',
    company: 'Makro Key',
    role: 'Full Stack Developer (Intern)',
    employmentType: 'Internship',
    startDate: '2026-08',
    // no endDate -> renders as "Present"
    summary: [
      // TODO: replace with your real responsibilities/impact at Makro Key
      'Placeholder bullet describing what you build or work on day to day.',
      'Placeholder bullet describing a specific contribution or feature.',
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'Tailwind CSS'],
    logo: companyLogo('makro-key'),
  },
  {
    slug: 'previous-company',
    company: 'Previous Company',
    role: 'Junior Software Engineer',
    employmentType: 'Full-time',
    startDate: '2022-01',
    endDate: '2024-01',
    summary: [
      // TODO: replace with your real previous role details
      'Placeholder description of previous work and responsibilities.',
    ],
    techStack: ['JavaScript', 'PHP', 'MySQL'],
    logo: companyLogo('previous-company'),
  },
]

export const site = {
  name: 'Your Name',
  brand: {
    name: 'furkan',
    suffix: '.dev',
  },
  role: 'Software Engineer',
  tagline:
    'Third-year Software Engineering student building full stack applications, with a growing focus on backend systems and DevOps tooling.',
  email: 'furkancebeci037@gmail.com',
  location: 'Remote',
  about: [
    "I'm a 3rd-year Software Engineering student at Ankara Yıldırım Beyazıt University who enjoys turning ideas into real, working applications.",
    "I'm currently working towards becoming a Full-Stack Developer, with a growing interest in backend development and modern web technologies. I enjoy working with technologies like Java, Python, React, and Node.js, while exploring tools such as Docker and AWS.",
    'I believe the best way to learn software is by building. Every project gives me a chance to experiment, solve problems, learn something new, and become a better developer.',
    'Still learning. Still building. Still improving.',
  ],
  nav: [
    { href: '#about', label: 'About' },
    { href: '#portfolio', label: 'Portfolio' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
  ],
  cta: {
    href: '#contact',
    label: 'Contact Me',
  },
  social: [
    { href: 'https://github.com/furkanswiss', label: 'GitHub' },
    { href: 'https://www.linkedin.com/in/furkan-cebeci-91073530a/', label: 'LinkedIn' },
  ],
  experience,
} as const
