import type { ComponentType, SVGProps } from 'react'
import { motion } from 'motion/react'
import { ArrowRight, Mail, MapPin } from 'lucide-react'

import { site } from '@/lib/site'

const accentTextClass =
  'bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent'

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5C5.73.5.99 5.24.99 11.5c0 4.86 3.15 8.98 7.52 10.43.55.1.75-.24.75-.53v-1.86c-3.06.67-3.71-1.48-3.71-1.48-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.67.08-.67 1.1.08 1.68 1.14 1.68 1.14.98 1.69 2.57 1.2 3.2.92.1-.71.38-1.2.69-1.48-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.19 1.13-2.96-.11-.28-.49-1.4.11-2.92 0 0 .92-.3 3.02 1.13a10.4 10.4 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.52.22 2.64.11 2.92.7.77 1.13 1.76 1.13 2.96 0 4.23-2.58 5.16-5.03 5.43.4.34.74 1 .74 2.02v3c0 .29.2.64.76.53A10.53 10.53 0 0 0 23.01 11.5C23.01 5.24 18.27.5 12 .5Z" />
    </svg>
  )
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
    </svg>
  )
}

const socialIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
}

export function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto flex min-h-[calc(100svh-var(--header-offset))] max-w-5xl flex-col justify-center px-4 py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <span className="inline-block rounded-full bg-indigo-50 px-4 py-1 text-xs font-semibold tracking-wider text-indigo-600 uppercase">
          Get in touch
        </span>
        <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Let's build something{' '}
          <span className={accentTextClass}>amazing</span> together.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-slate-600">
          Open to internship and junior software engineering opportunities —
          especially frontend and full-stack roles where I can keep learning
          and shipping real work.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_1fr]"
      >
        {/* Left: primary CTA card */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <h3 className="text-xl font-semibold text-slate-900">
              Start a conversation
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              I respond personally to every message. The quickest way to
              reach me is email — but feel free to use any of the channels
              below.
            </p>

            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-indigo-200"
            >
              Get In Touch
              <ArrowRight aria-hidden className="size-4" />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
              Find me on
            </p>
            <div className="flex items-center gap-2">
              {site.social.map((link) => {
                const Icon = socialIcons[link.label]
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {Icon ? <Icon className="size-4" /> : link.label[0]}
                  </a>
                )
              })}
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="flex size-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right: info cards */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Mail className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Email
              </p>
              <a
                href={`mailto:${site.email}`}
                className="truncate text-sm font-semibold text-slate-900 hover:text-indigo-600"
              >
                {site.email}
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <MapPin className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                Location
              </p>
              <p className="text-sm font-semibold text-slate-900">
                {site.location}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
