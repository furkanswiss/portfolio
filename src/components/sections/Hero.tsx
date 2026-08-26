import type { ComponentType, SVGProps } from 'react'
import { Download, Mail } from 'lucide-react'

import avatarUrl from '@/assets/preview-2.webp'
import { Button } from '@/components/ui/button'
import { useTypewriter } from '@/hooks/useTypewriter'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

const HEADLINE_LEAD = "I'm a "
const ROLE_PHRASES = ['Software Engineering Student','Aspiring Full-Stack Developer'] as const

const LONGEST_ROLE_PHRASE = ROLE_PHRASES.reduce((longest, phrase) =>
  phrase.length > longest.length ? phrase : longest
)

const CV_URL = '/cv.pdf'

const STATEMENT_SUBTEXT = 'Because ideas mean nothing until they run.'

const accentTextClass =
  'bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent'

type BrandIcon = ComponentType<SVGProps<SVGSVGElement>>

// lucide-react no longer ships brand marks, so GitHub and LinkedIn stay inline.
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

const socialIcons: Record<string, BrandIcon> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
}

function Caret({ animated }: { animated: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        'ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] rounded-full bg-gradient-to-b from-indigo-600 to-violet-600',
        animated && 'animate-pulse motion-reduce:animate-none'
      )}
    />
  )
}

function CurvedArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 44"
      fill="none"
      className={cn('text-indigo-500', className)}
    >
      <path
        d="M60 6C52 26 36 36 12 38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M21 42 12 38l8-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ProfileImage() {
  return (
    <div className="relative isolate w-fit">
      <div
        aria-hidden
        className="absolute -inset-4 -z-10 translate-x-4 -translate-y-3 rounded-[3rem] bg-gradient-to-br from-indigo-500 to-violet-600 opacity-55 blur-3xl"
      />
      <img
        src={avatarUrl}
        alt="Illustrated portrait of Furkan coding on a laptop"
        width={280}
        height={280}
        className="h-[280px] w-[280px] max-w-full rounded-2xl object-cover object-top"
      />
    </div>
  )
}

function Statement() {
  return (
    <div className="min-w-0 flex-1">
      <p className="text-xl text-slate-500 sm:text-2xl">A student who turns</p>
      <p className="mt-1 text-4xl leading-tight font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
        {'"what if?" into "what if I '}
        <span className={accentTextClass}>build</span>
        {' it?"'}
      </p>
      <p className="mt-4 text-sm text-slate-400 sm:text-base">
        {STATEMENT_SUBTEXT}
      </p>
    </div>
  )
}

export function Hero() {
  const { text: role, isAnimated } = useTypewriter(ROLE_PHRASES)

  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100svh-var(--header-offset))] max-w-5xl flex-col justify-center px-4 pt-4 pb-20"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
        <div className="w-fit shrink-0">
          <div className="mb-2 ml-12 flex w-fit max-w-full items-start gap-3 sm:ml-16">
            <CurvedArrow className="h-10 w-14 shrink-0 -scale-100" />
            <p className="-mt-3 whitespace-nowrap text-lg font-medium text-slate-900">
              Hello! I Am <span className={accentTextClass}>Furkan Cebeci</span>
            </p>
          </div>

          <ProfileImage />
        </div>

        <Statement />
      </div>

      <h1 className="mt-10 grid text-3xl leading-tight font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
        <span className="sr-only">{`${HEADLINE_LEAD}${ROLE_PHRASES[0]}`}</span>
        <span aria-hidden className="invisible col-start-1 row-start-1">
          {HEADLINE_LEAD}
          {LONGEST_ROLE_PHRASE}
          <Caret animated={false} />
        </span>
        <span aria-hidden className="col-start-1 row-start-1">
          {HEADLINE_LEAD}
          <span className={accentTextClass}>{role}</span>
          <Caret animated={isAnimated} />
        </span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg text-slate-600">{site.tagline}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button
          asChild
          className="h-10 gap-2 bg-gradient-to-r from-indigo-600 to-violet-600 px-5 text-white shadow-sm transition-opacity duration-200 hover:from-indigo-600 hover:to-violet-600 hover:opacity-90"
        >
          <a href={CV_URL} download>
            <Download aria-hidden />
            Download CV
          </a>
        </Button>

        <div className="flex items-center gap-1">
          {site.social.map((item) => {
            const Icon = socialIcons[item.label]
            if (!Icon) {
              return null
            }

            return (
              <Button
                key={item.label}
                asChild
                variant="ghost"
                size="icon"
                className="text-slate-600 hover:text-slate-900"
              >
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                >
                  <Icon aria-hidden />
                </a>
              </Button>
            )
          })}
          <Button
            asChild
            variant="ghost"
            size="icon"
            className="text-slate-600 hover:text-slate-900"
          >
            <a href={`mailto:${site.email}`} aria-label="Email">
              <Mail aria-hidden />
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
