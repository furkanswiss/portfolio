import { motion } from 'motion/react'

import { site, techStack } from '@/lib/site'

const accentTextClass =
  'bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent'

function TerminalCard() {
  const lines: { prompt: string; output: string | string[] }[] = [
    { prompt: 'whoami', output: `${site.brand.name}${site.brand.suffix}` },
    { prompt: 'role', output: 'Full Stack Developer (Intern) @ Makro Key' },
    { prompt: 'status', output: 'Open to opportunities' },
    { prompt: 'location', output: site.location },
    { prompt: 'focus', output: 'Backend systems, DevOps tooling' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 shadow-sm"
    >
      {/* Title bar */}
      <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-red-400/70" />
        <span className="size-2.5 rounded-full bg-yellow-400/70" />
        <span className="size-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 font-mono text-xs text-slate-400">
          zsh — {site.brand.name}
        </span>
      </div>

      {/* Body */}
      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed">
        {lines.map((line, i) => (
          <div key={line.prompt}>
            <p>
              <span className="text-emerald-400">➜</span>{' '}
              <span className="text-indigo-400">~</span>{' '}
              <span className="text-slate-200">{line.prompt}</span>
            </p>
            <p className="pl-4 text-slate-400">
              {Array.isArray(line.output)
                ? line.output.map((o) => <span key={o}>{o}</span>)
                : line.output}
              {i === lines.length - 1 && (
                <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-slate-400 align-middle" />
              )}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20">
      <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.5fr)_minmax(16rem,22rem)] lg:gap-16">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="font-inter text-4xl font-bold tracking-tight sm:text-5xl"
          >
            About <span className={accentTextClass}>me</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="font-inter mt-6 space-y-5 text-lg leading-[1.85] text-slate-700"
          >
            {site.about.map((paragraph, index) => (
              <p
                key={paragraph}
                className={
                  index === site.about.length - 1
                    ? 'font-medium text-slate-800'
                    : undefined
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-12"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              Tech stack
            </h3>

            <div className="mt-5 grid items-start gap-x-10 gap-y-7 sm:grid-cols-2">
              {techStack.map((category) => (
                <div key={category.name}>
                  <p className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                    {category.name}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm"
                      >
                        <span className="flex size-5 items-center justify-center">
                          <img
                            src={item.icon}
                            alt=""
                            className="size-3.5"
                            loading="lazy"
                          />
                        </span>
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="lg:pt-2">
          <TerminalCard />
        </div>
      </div>
    </section>
  )
}
