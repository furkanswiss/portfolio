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
  about:
    'Placeholder about section. Add a short summary of your background, what you work on, and the kind of problems you like to solve.',
  nav: [
    { href: '#home', label: 'Home' },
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
  skills: [
    'TypeScript',
    'React',
    'Node.js',
    'Vite',
    'Tailwind CSS',
  ],
  experience: [
    {
      company: 'Company Name',
      role: 'Software Engineer',
      period: '2024 — Present',
      summary: 'Placeholder description of your current role and impact.',
    },
    {
      company: 'Previous Company',
      role: 'Junior Software Engineer',
      period: '2022 — 2024',
      summary: 'Placeholder description of previous work and responsibilities.',
    },
  ],
} as const
