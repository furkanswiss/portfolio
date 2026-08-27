import type { ComponentType, SVGProps } from 'react'
import { Mail } from 'lucide-react'

import { site } from '@/lib/site'
import { GithubIcon, LinkedinIcon } from '@/components/icons/brand-icons'

const socialIcons: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
}

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand + tagline */}
          <div className="max-w-xs">
            <a href="#home" className="text-lg font-bold text-slate-900">
              {site.brand.name}
              <span className="text-indigo-600">{site.brand.suffix}</span>
            </a>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              {site.tagline}
            </p>
          </div>

          {/* Nav + social, one aligned row */}
          <div className="flex flex-wrap items-center gap-x-12 gap-y-3 sm:gap-x-16">
            <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-600 transition-colors duration-200 hover:text-indigo-600"
                >
                  {item.label}
                </a>
              ))}
            </nav>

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
                    className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {Icon ? <Icon className="size-4" /> : link.label[0]}
                  </a>
                )
              })}
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="flex size-9 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Furkan.dev. All rights reserved.
          </p>
          <p>Built with React, Vite, and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  )
}
