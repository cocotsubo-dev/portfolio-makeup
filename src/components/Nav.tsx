import { useState } from 'react'
import { Link } from '@tanstack/react-router'

const NAV_LINKS = [
  { to: '/', label: 'Accueil' },
  { to: '/prestations', label: 'Prestations' },
  { to: '/experiences', label: 'Parcours' },
  { to: '/rendez-vous', label: 'Rendez-vous' },
] as const

export function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur supports-[backdrop-filter]:bg-background/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <Link
          to="/"
          className="font-display text-2xl tracking-tight text-foreground"
          onClick={() => setOpen(false)}
        >
          Julien Hue
          <span className="ml-2 align-middle text-[0.6rem] uppercase tracking-[0.3em] text-accent">
            Makeup
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="relative text-sm uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-foreground [&.active]:text-foreground [&.active]:after:absolute [&.active]:after:-bottom-2 [&.active]:after:left-0 [&.active]:after:h-[2px] [&.active]:after:w-full [&.active]:after:bg-accent"
              activeOptions={{ exact: link.to === '/' }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/rendez-vous"
            className="rounded-full bg-primary px-5 py-2.5 text-sm uppercase tracking-[0.15em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Prendre rendez-vous
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Ouvrir le menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`h-[1.5px] w-6 bg-foreground transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
          />
          <span
            className={`h-[1.5px] w-6 bg-foreground transition-opacity ${open ? 'opacity-0' : ''}`}
          />
          <span
            className={`h-[1.5px] w-6 bg-foreground transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border/70 bg-background px-6 pb-6 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="rounded-md px-2 py-3 text-base text-foreground/80 [&.active]:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  )
}
