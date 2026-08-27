import { useState } from 'react'
import { motion } from 'motion/react'
import { Briefcase, ChevronDown } from 'lucide-react'

import { getTechIcon, site, type ExperienceItem } from '@/lib/site'
import { cn } from '@/lib/utils'

const accentTextClass =
  'bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent'

function formatMonthYear(value: string) {
  const [year, month] = value.split('-').map(Number)
  return new Date(year, (month ?? 1) - 1).toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

function computeDuration(startDate: string, endDate?: string) {
  const [startYear, startMonth] = startDate.split('-').map(Number)
  const start = new Date(startYear, (startMonth ?? 1) - 1)

  let end: Date
  if (endDate) {
    const [endYear, endMonth] = endDate.split('-').map(Number)
    end = new Date(endYear, (endMonth ?? 1) - 1)
  } else {
    const now = new Date()
    end = new Date(now.getFullYear(), now.getMonth())
  }

  let totalMonths =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth()) +
    1
  totalMonths = Math.max(totalMonths, 1)

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  const parts: string[] = []
  if (years > 0) parts.push(`${years} yr${years > 1 ? 's' : ''}`)
  if (months > 0 || years === 0) parts.push(`${months} mo`)

  return parts.join(' ')
}

function CompanyLogo({ item }: { item: ExperienceItem }) {
  if (item.logo) {
    return (
      <img
        src={item.logo}
        alt={`${item.company} logo`}
        className="size-full object-contain"
      />
    )
  }

  return (
    <span className="text-sm font-semibold text-indigo-600">
      {item.company.slice(0, 2).toUpperCase()}
    </span>
  )
}

function ExperienceCard({
  item,
  alignRight,
  index,
}: {
  item: ExperienceItem
  alignRight: boolean
  index: number
}) {
  const [expanded, setExpanded] = useState(false)
  const current = !item.endDate
  const dateRange = `${formatMonthYear(item.startDate)} – ${
    current ? 'Present' : formatMonthYear(item.endDate!)
  }`
  const hasMoreThanOneBullet = item.summary.length > 1

  return (
    <motion.li
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex flex-col gap-4 pl-14 sm:grid sm:grid-cols-2 sm:gap-x-12 sm:pl-0"
    >
      {/* Node on the central line */}
      <div
        aria-hidden
        className={cn(
          'absolute left-0 top-1 z-10 flex size-9 items-center justify-center rounded-full border bg-white shadow-sm sm:left-1/2 sm:-translate-x-1/2',
          current
            ? 'border-indigo-300 text-indigo-600'
            : 'border-slate-200 text-slate-400'
        )}
      >
        {current && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-indigo-400/30" />
        )}
        <Briefcase className="relative size-3.5" />
      </div>

      {/* Short connector stub from node to card, desktop only */}
      <div
        aria-hidden
        className={cn(
          'absolute top-[18px] hidden h-px w-8 bg-slate-200 sm:block',
          alignRight ? 'left-1/2' : 'right-1/2'
        )}
      />

      {/* Empty spacer keeps the alternating grid column layout on desktop */}
      <div className={cn('hidden sm:block', alignRight ? 'sm:order-1' : 'sm:order-2')} />

      {/* Card */}
      <div
        className={cn(
          'rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/60',
          alignRight ? 'sm:order-2' : 'sm:order-1'
        )}
      >
        {/* Header: logo + title/company */}
        <div className="flex items-start gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50">
            <CompanyLogo item={item} />
          </div>
          <div className="min-w-0">
            <h3 className="text-base font-semibold text-slate-900">
              {item.role}
            </h3>
            <p className={cn('text-sm font-medium', accentTextClass)}>
              {item.company}
            </p>
          </div>
        </div>

        {/* Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-4">
          <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-600">
            {item.employmentType}
          </span>
          <span className="rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700">
            {computeDuration(item.startDate, item.endDate)}
          </span>
          <span className="text-[11px] text-slate-400">{dateRange}</span>
          {current && (
            <span className="ml-auto flex items-center gap-1 text-[11px] font-medium text-emerald-600">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
              </span>
              Current
            </span>
          )}
        </div>

        {/* Summary */}
        <div className="relative mt-3">
          <p
            className={cn(
              'text-xs leading-relaxed text-slate-600',
              !expanded && 'line-clamp-3'
            )}
          >
            {item.summary.map((bullet, i) => (
              <span key={i}>
                {i > 0 && ' '}• {bullet}
              </span>
            ))}
          </p>

          {hasMoreThanOneBullet && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 outline-none transition-colors hover:text-violet-600 focus-visible:ring-2 focus-visible:ring-indigo-500/60"
            >
              {expanded ? 'Show less' : 'Show more'}
              <ChevronDown
                aria-hidden
                className={cn(
                  'size-3 transition-transform duration-200',
                  expanded && 'rotate-180'
                )}
              />
            </button>
          )}
        </div>

        {/* Tech stack, with real icons where available */}
        {item.techStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-4">
            {item.techStack.map((tech) => {
              const icon = getTechIcon(tech)
              return (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600"
                >
                  {icon && (
                    <img src={icon} alt="" className="size-3.5" loading="lazy" />
                  )}
                  {tech}
                </span>
              )
            })}
          </div>
        )}
      </div>
    </motion.li>
  )
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-4xl px-4 py-20">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
          <span className={accentTextClass}>Experience</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          A timeline of roles, responsibilities, and the impact I've made
          along the way.
        </p>
      </motion.div>

      <div className="relative mt-16">
        <div
          aria-hidden
          className="absolute left-[17px] top-2 bottom-2 w-px bg-gradient-to-b from-indigo-200 via-violet-200 to-transparent sm:left-1/2 sm:-translate-x-1/2"
        />

        <ul className="space-y-10 sm:space-y-14">
          {site.experience.map((item, index) => (
            <ExperienceCard
              key={item.slug}
              item={item}
              index={index}
              alignRight={index % 2 === 1}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
