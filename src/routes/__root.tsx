import { HeadContent, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'

import { Nav } from '@/components/Nav'
import { Footer } from '@/components/Footer'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Julien Hue — Maquilleur Professionnel Freelance à Nice',
      },
      {
        name: 'description',
        content:
          "Julien Hue, maquilleur professionnel freelance basé à Nice, se déplace à domicile ou en extérieur pour vos événements. Découvrez ses prestations et prenez rendez-vous en ligne.",
      },
    ],
  }),
  component: RootComponent,
  shellComponent: RootDocument,
})

function RootComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Nav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        <div className="grain-overlay" />
        {children}
        <Scripts />
      </body>
    </html>
  )
}
