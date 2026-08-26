import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { site } from '@/lib/site'
import { cn } from '@/lib/utils'

type NavItem = (typeof site.nav)[number]

const focusRing =
  'rounded-md outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 focus-visible:ring-offset-2 focus-visible:ring-offset-white'

function Brand({
  onSelect,
  className,
}: {
  onSelect?: () => void
  className?: string
}) {
  return (
    <a
      href="#top"
      onClick={onSelect}
      className={cn(
        'font-mono text-sm font-semibold tracking-tight transition-opacity duration-200 hover:opacity-80',
        focusRing,
        className
      )}
    >
      <span className="text-slate-900">{site.brand.name}</span>
      <span className="bg-gradient-to-r from-indigo-500 to-violet-500 bg-clip-text text-transparent">
        {site.brand.suffix}
      </span>
    </a>
  )
}

function NavLink({
  item,
  isActive,
  onSelect,
  className,
}: {
  item: NavItem
  isActive: boolean
  onSelect?: () => void
  className?: string
}) {
  return (
    <a
      href={item.href}
      aria-current={isActive ? 'page' : undefined}
      onClick={onSelect}
      className={cn(
        'group relative inline-flex items-center px-1 py-1.5 text-sm transition-colors duration-200',
        isActive ? 'text-slate-900' : 'text-slate-600 hover:text-slate-900',
        focusRing,
        className
      )}
    >
      {item.label}
      <span
        aria-hidden
        className={cn(
          'absolute inset-x-1 bottom-0 h-0.5 origin-left rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-transform duration-200',
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
        )}
      />
    </a>
  )
}

function ContactButton({
  onSelect,
  className,
}: {
  onSelect?: () => void
  className?: string
}) {
  return (
    <Button
      asChild
      className={cn(
        'h-9 gap-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 px-4 text-white shadow-sm transition-opacity duration-200 hover:from-indigo-500 hover:to-violet-500 hover:opacity-90',
        className
      )}
    >
      <a href={site.cta.href} onClick={onSelect}>
        {site.cta.label}
        <ArrowUpRight aria-hidden />
      </a>
    </Button>
  )
}

function useActiveSection(items: readonly NavItem[]) {
  const [activeHref, setActiveHref] = useState<string | null>(null)

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null)

    if (sections.length === 0) {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) {
          setActiveHref(`#${visible[0].target.id}`)
        }
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: [0, 0.25, 0.5, 1] }
    )

    for (const section of sections) {
      observer.observe(section)
    }

    return () => observer.disconnect()
  }, [items])

  return { activeHref, setActiveHref }
}

export function Header() {
  const { activeHref, setActiveHref } = useActiveSection(site.nav)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header id="top" className="sticky top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white/85 px-5 shadow-sm backdrop-blur-md sm:px-6">
        <Brand />

        <div className="flex items-center gap-6">
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <NavLink
                    item={item}
                    isActive={activeHref === item.href}
                    onSelect={() => setActiveHref(item.href)}
                  />
                </li>
              ))}
            </ul>
          </nav>

          <ContactButton className="hidden sm:inline-flex" />

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                aria-label="Open navigation menu"
                className={cn('text-slate-700 lg:hidden', focusRing)}
              >
                <Menu aria-hidden />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle asChild>
                  <Brand className="w-fit" onSelect={() => setMenuOpen(false)} />
                </SheetTitle>
                <SheetDescription>{site.role}</SheetDescription>
              </SheetHeader>

              <nav aria-label="Mobile" className="px-4">
                <ul className="flex flex-col gap-1">
                  {site.nav.map((item) => (
                    <li key={item.href}>
                      <NavLink
                        item={item}
                        isActive={activeHref === item.href}
                        onSelect={() => {
                          setActiveHref(item.href)
                          setMenuOpen(false)
                        }}
                        className="w-full py-2.5 text-base"
                      />
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="px-4 sm:hidden">
                <ContactButton
                  className="w-full"
                  onSelect={() => setMenuOpen(false)}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
