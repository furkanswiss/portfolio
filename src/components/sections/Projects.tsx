import { useState } from 'react'
import type { ComponentType, KeyboardEvent, SVGProps } from 'react'
import { ArrowRight, Award, Code2, ExternalLink, Layers } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { certificates, techStack, type Certificate } from '@/data/portfolio'
import { projects, type Project } from '@/data/projects'
import { cn } from '@/lib/utils'

type TabId = 'projects' | 'certificates' | 'tech'

type Tab = {
  id: TabId
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement>>
}

const TABS: Tab[] = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'tech', label: 'Tech Stack', icon: Layers },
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

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className={cardClass}>
      <div className="aspect-video overflow-hidden border-b border-slate-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50">
        <ProjectThumbnail project={project} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-slate-900">{project.title}</h3>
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
            asChild
            variant="outline"
            size="lg"
            className="gap-1.5 border-slate-200 text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <a href={project.detailsHref ?? '#'}>
              Details
              <ArrowRight
                aria-hidden
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </Button>
        </div>
      </div>
    </li>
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

function TechStackPanel() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {techStack.map((category) => (
        <li key={category.name} className={cn(cardClass, 'p-5')}>
          <h3 className="font-semibold text-slate-900">{category.name}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {category.items.map((item) => (
              <li
                key={item.name}
                className="flex items-center gap-1.5 rounded-full border border-dashed border-indigo-200 bg-indigo-50/70 px-3 py-1 font-mono text-xs text-indigo-700"
              >
                <img
                  src={item.icon}
                  alt=""
                  loading="lazy"
                  width={20}
                  height={20}
                  className="size-5"
                />
                {item.name}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  )
}

const panels: Record<TabId, ComponentType> = {
  projects: ProjectsPanel,
  certificates: CertificatesPanel,
  tech: TechStackPanel,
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
        Explore my journey through projects, certifications, and technical
        expertise. Each section represents a milestone in my continuous learning
        path.
      </p>

      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="mt-10 grid grid-cols-3 gap-1 rounded-2xl border border-slate-200 bg-white/80 p-1.5 shadow-sm backdrop-blur-sm"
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
