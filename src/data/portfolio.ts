import cloudComputingCertificate from '@/assets/certificates/cloud-computing.jpg'
import gitGithubCertificate from '@/assets/certificates/git-github.jpg'
import htmlCssJsCertificate from '@/assets/certificates/html-css-js.jpg'
import softwareEngineeringCertificate from '@/assets/certificates/software-engineering.jpg'
import cIcon from '@/assets/icons/c.svg?no-inline'
import cppIcon from '@/assets/icons/cpp.svg?no-inline'
import cssIcon from '@/assets/icons/css.svg?no-inline'
import dockerIcon from '@/assets/icons/docker.svg?no-inline'
import gitIcon from '@/assets/icons/git.svg?no-inline'
import githubIcon from '@/assets/icons/github.svg?no-inline'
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
import vscodeIcon from '@/assets/icons/vscode.svg?no-inline'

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
      { name: 'C', icon: cIcon },
      { name: 'C++', icon: cppIcon },
      { name: 'JavaScript', icon: jsIcon },
      { name: 'TypeScript', icon: tsIcon },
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
    name: 'Backend & Database',
    items: [
      { name: 'Node.js', icon: nodejsIcon },
      { name: 'PHP', icon: phpIcon },
      { name: 'Laravel', icon: laravelIcon },
      { name: 'MySQL', icon: mysqlIcon },
      { name: 'MongoDB', icon: mongodbIcon },
      { name: 'Docker', icon: dockerIcon },
    ],
  },
  {
    name: 'Tools',
    items: [
      { name: 'Git', icon: gitIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'VS Code', icon: vscodeIcon },
    ],
  },
]
