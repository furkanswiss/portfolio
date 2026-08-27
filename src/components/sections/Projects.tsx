import { useEffect, useId, useRef, useState } from 'react'
import type { ComponentType, KeyboardEvent, SVGProps } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Award, Code2, ExternalLink, X } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { certificates, type Certificate } from '@/data/portfolio'
import {
  projects,
  type Project,
  type ProjectDetails,
} from '@/data/projects'
import { getTechIcon } from '@/lib/site'
import { cn } from '@/lib/utils'

type TabId = 'projects' | 'certificates'

type Tab = {
  id: TabId
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const TABS: Tab[] = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
]

const accentTextClass =
  'bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent'

const cardClass =
  'group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60'

const linkClass =
  'inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-indigo-600 outline-none transition-colors duration-200 hover:text-violet-600 focus-visible:ring-2 focus-visible:ring-indigo-500/60'

function ProjectThumbnail({ project }: { project: Project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
      />
    )
  }

  return (
    <div className="flex size-full items-center justify-center">
      <span className="font-mono text-4xl font-semibold text-indigo-200">
        {project.title.slice(0, 2).toUpperCase()}
      </span>
    </div>
  )
}

const detailLabelClass =
  'text-xs font-medium tracking-wider text-slate-400 uppercase'

function ProjectDetailsBody({ details }: { details: ProjectDetails }) {
  return (
    <div className="space-y-6">
      <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <div>
          <dt className={detailLabelClass}>Role</dt>
          <dd className="mt-1 font-medium text-slate-900">{details.role}</dd>
        </div>
        <div>
          <dt className={detailLabelClass}>Duration</dt>
          <dd className="mt-1 font-medium text-slate-900">
            {details.duration}
          </dd>
        </div>
      </dl>

      <div className="space-y-3 text-sm leading-relaxed text-slate-600">
        {details.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div>
        <p className={detailLabelClass}>Tech stack</p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {details.techStack.map((tech) => {
            const icon = getTechIcon(tech)
            return (
              <span
                key={tech}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600"
              >
                {icon && (
                  <img src={icon} alt="" className="size-3.5" loading="lazy" />
                )}
                {tech}
              </span>
            )
          })}
        </div>
      </div>

      <div>
        <p className={detailLabelClass}>My contribution</p>
        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-600">
          {details.contribution.map((item) => (
            <li key={item} className="flex gap-2.5">
              <span
                aria-hidden
                className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const [active, setActive] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)
  const id = useId()
  const liveHref = project.details?.liveWebsite ?? project.demoHref

  useEffect(() => {
    if (!active) return

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') setActive(false)
    }
    const onClickOutside = (event: MouseEvent | TouchEvent) => {
      if (cardRef.current && !cardRef.current.contains(event.target as Node)) {
        setActive(false)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('mousedown', onClickOutside)
    document.addEventListener('touchstart', onClickOutside)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('mousedown', onClickOutside)
      document.removeEventListener('touchstart', onClickOutside)
    }
  }, [active])

  return (
    <>
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {active && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm"
                />
                <div className="fixed inset-0 z-50 grid place-items-center p-4">
                  <motion.div
                    layoutId={`project-card-${id}`}
                    ref={cardRef}
                    className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
                  >
                    <motion.div
                      layoutId={`project-image-${id}`}
                      className="aspect-video shrink-0 overflow-hidden border-b border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50"
                    >
                      <ProjectThumbnail project={project} />
                    </motion.div>

                    <div className="flex-1 overflow-y-auto p-6">
                      <div className="flex items-start justify-between gap-4">
                        <motion.h3
                          layoutId={`project-title-${id}`}
                          className="text-2xl font-semibold text-slate-900"
                        >
                          {project.title}
                        </motion.h3>
                        <button
                          type="button"
                          aria-label="Close"
                          onClick={() => setActive(false)}
                          className="flex size-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        >
                          <X className="size-4" />
                        </button>
                      </div>

                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-4"
                      >
                        {project.details ? (
                          <ProjectDetailsBody details={project.details} />
                        ) : (
                          <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                            {project.description}
                          </p>
                        )}
                      </motion.div>

                      {liveHref ? (
                        <a
                          href={liveHref}
                          target="_blank"
                          rel="noreferrer"
                          className={cn(linkClass, 'mt-6')}
                        >
                          {project.details?.liveWebsite
                            ? 'Live Website'
                            : 'Live Demo'}
                          <ExternalLink aria-hidden className="size-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </motion.div>
                </div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )}

      <motion.li layoutId={`project-card-${id}`} className={cardClass}>
        <motion.div
          layoutId={`project-image-${id}`}
          className="aspect-video overflow-hidden border-b border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50"
        >
          <ProjectThumbnail project={project} />
        </motion.div>

        <div className="flex flex-1 flex-col p-5">
          <motion.h3
            layoutId={`project-title-${id}`}
            className="text-lg font-semibold text-slate-900"
          >
            {project.title}
          </motion.h3>
          <p className="mt-2 line-clamp-2 text-sm text-slate-600">
            {project.description}
          </p>

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            {project.demoHref ? (
              <a
                href={project.demoHref}
                target="_blank"
                rel="noreferrer"
                className={linkClass}
              >
                Live Demo
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            ) : (
              <span />
            )}

            <Button
              type="button"
              variant="outline"
              size="lg"
              onClick={() => setActive(true)}
              className="gap-1.5 border-slate-200 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
            >
              Details
              <ArrowRight
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Button>
          </div>
        </div>
      </motion.li>
    </>
  )
}

function ProjectsPanel() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} project={project} />
      ))}
    </ul>
  )
}

function CertificateThumbnail({ certificate }: { certificate: Certificate }) {
  if (certificate.image) {
    return (
      <img
        src={certificate.image}
        alt={`${certificate.title} certificate`}
        loading="lazy"
        className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
      />
    )
  }

  return (
    <div className="flex size-full items-center justify-center">
      <span
        aria-hidden
        className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-sm"
      >
        <Award className="size-5" />
      </span>
    </div>
  )
}

function CertificatesPanel() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((certificate) => (
        <li key={certificate.title} className={cardClass}>
          <div className="aspect-video overflow-hidden border-b border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50">
            <CertificateThumbnail certificate={certificate} />
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-semibold text-slate-900">
              {certificate.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              {certificate.issuer} · {certificate.year}
            </p>

            {certificate.href ? (
              <a
                href={certificate.href}
                target="_blank"
                rel="noreferrer"
                className={cn(linkClass, 'mt-auto pt-4')}
              >
                View credential
                <ExternalLink aria-hidden className="size-3.5" />
              </a>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  )
}

const panels: Record<TabId, ComponentType> = {
  projects: ProjectsPanel,
  certificates: CertificatesPanel,
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<TabId>('projects')
  const ActivePanel = panels[activeTab]

  const onTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const offset =
      event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
    if (offset === 0) {
      return
    }

    event.preventDefault()
    const nextTab = TABS[(index + offset + TABS.length) % TABS.length]
    setActiveTab(nextTab.id)
    document.getElementById(`${nextTab.id}-tab`)?.focus()
  }

  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-4 py-20">
      <h2 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
        <span className={accentTextClass}>Portfolio Showcase</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-slate-600">
        Explore my journey through projects and certifications. Each section
        represents a milestone in my continuous learning path.
      </p>

      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="mt-10 grid grid-cols-2 gap-1 rounded-2xl border border-slate-200 bg-white/80 p-1.5 shadow-sm backdrop-blur-sm"
      >
        {TABS.map((tab, index) => {
          const isActive = tab.id === activeTab

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`${tab.id}-tab`}
              aria-selected={isActive}
              aria-controls={`${tab.id}-panel`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => onTabKeyDown(event, index)}
              className={cn(
                'flex flex-col items-center justify-center gap-1.5 rounded-xl px-3 py-3 text-sm font-medium outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-indigo-500/60 sm:flex-row sm:gap-2',
                isActive
                  ? 'bg-gradient-to-r from-indigo-50 to-violet-50 text-indigo-700 shadow-sm'
                  : 'text-slate-500 hover:text-slate-900'
              )}
            >
              <tab.icon aria-hidden className="size-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        id={`${activeTab}-panel`}
        role="tabpanel"
        aria-labelledby={`${activeTab}-tab`}
        tabIndex={0}
        className="mt-8 outline-none"
      >
        <ActivePanel />
      </div>
    </section>
  )
}
