
/**
 * Screenshots live in `src/assets/projects` and are matched by file name:
 * a project with `slug: 'aybu-asec'` picks up `aybu-asec.png|jpg|jpeg|webp`.
 * Projects without a matching file fall back to a themed placeholder.
 */
const projectImages = import.meta.glob<string>(
  '../assets/projects/*.{png,jpg,jpeg,webp}',
  { eager: true, query: '?no-inline', import: 'default' }
)

function projectImage(slug: string): string | undefined {
  const entry = Object.entries(projectImages).find(
    ([path]) => path.split('/').pop()?.replace(/\.\w+$/, '') === slug
  )

  return entry?.[1]
}

export type ProjectDetails = {
  role: string
  duration: string
  summary: string[]
  techStack: string[]
  contribution: string[]
  liveWebsite?: string
}

export type Project = {
  slug: string
  title: string
  description: string
  image?: string
  demoHref?: string
  detailsHref?: string
  details?: ProjectDetails
}

export const projects: Project[] = [
  {
    slug: 'aybu-asec',
    title: 'AYBU ASEC Website',
    description:
      'Official website of the AYBU Software Engineering Club, built to manage events, announcements, career opportunities, and community content.',
    image: projectImage('aybu-asec'),
    demoHref: 'https://aybuasec.org',
    details: {
      role: 'Full-Stack Developer',
      duration: '~1 Year',
      summary: [
        'Contributed to the development and continuous improvement of the official website of ASEC, the Software Engineering Club of Ankara Yıldırım Beyazıt University.',
        'Worked on building and maintaining features including user authentication, announcements, events, job and internship listings, blog content, gallery management, and other community-focused functionality.',
      ],
      techStack: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Docker'],
      contribution: [
        'Developed and maintained new website features',
        'Worked with PHP and MySQL for backend functionality',
        'Implemented database-driven content management',
        'Improved existing pages and user experience',
        'Worked on debugging, maintenance, and performance improvements',
      ],
      liveWebsite: 'https://aybuasec.org',
    },
  },
  {
    slug: 'autochat-discord',
    title: 'AutoChat-Discord',
    description:
      'AutoChat adalah solusi otomatisasi untuk mengirim pesan ke saluran Discord secara terjadwal. Pengguna dapat mengatur jadwal dan isi pesan sesuai kebutuhan.',
    image: projectImage('autochat-discord'),
    demoHref: '#',
    detailsHref: '#',
  },
  {
    slug: 'buku-catatan',
    title: 'Buku Catatan',
    description:
      'Buku Catatan adalah website yang memungkinkan pengguna untuk membuat, menyimpan, dan mengelola catatan pribadi dengan mudah.',
    image: projectImage('buku-catatan'),
    demoHref: '#',
    detailsHref: '#',
  },
]
