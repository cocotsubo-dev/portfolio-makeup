import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: Home,
})

const SKILLS = [
  'Conseil Make-up / Skincare / Parfums',
  'Coaching make-up',
  "Gestion d'équipe",
  'Gestion de magasin',
  'Management des objectifs commerciaux',
]

function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, oklch(0.72 0.09 55 / 0.5), transparent 70%)',
          }}
        />
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-10 lg:py-28">
          <div className="flex flex-col justify-center gap-6">
            <p className="text-xs uppercase tracking-[0.35em] text-accent">
              Maquilleur professionnel
            </p>
            <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Julien Hue
              <br />
              <span className="italic text-primary/80">sublime</span> votre
              regard.
            </h1>
            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Encré dans le monde du travail depuis mes 18 ans, je me suis
              spécialisé depuis 4 ans dans le maquillage, que j'en ai fait mon
              métier — conseil, coaching et mise en beauté sur-mesure.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/rendez-vous"
                className="rounded-full bg-primary px-7 py-3.5 text-sm uppercase tracking-[0.15em] text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5"
              >
                Prendre rendez-vous
              </Link>
              <Link
                to="/prestations"
                className="rounded-full border border-border px-7 py-3.5 text-sm uppercase tracking-[0.15em] text-foreground transition-colors hover:bg-secondary"
              >
                Voir les prestations
              </Link>
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute h-64 w-64 rounded-full bg-secondary sm:h-80 sm:w-80" />
            <div className="relative h-64 w-64 overflow-hidden rounded-full border border-accent/30 shadow-xl shadow-primary/10 sm:h-80 sm:w-80">
              <img
                src="/.netlify/images?url=/julien-hue.png&w=640&h=640&fit=cover&q=85"
                alt="Julien Hue, maquilleur professionnel"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Freelance / mobile banner */}
      <section className="border-y border-border/70 bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-6 py-8 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div className="flex items-center gap-4">
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M12 21c-4-4.5-7-8.2-7-11.5A7 7 0 0 1 12 2a7 7 0 0 1 7 7.5c0 3.3-3 7-7 11.5Z" />
              <circle cx="12" cy="9.5" r="2.4" />
            </svg>
            <p className="font-display text-lg leading-snug">
              Aujourd'hui freelance, je me déplace à l'extérieur — chez vous,
              sur votre lieu d'événement ou en institut partenaire.
            </p>
          </div>
          <Link
            to="/rendez-vous"
            className="shrink-0 rounded-full bg-primary-foreground px-6 py-2.5 text-sm uppercase tracking-[0.15em] text-primary transition-transform hover:-translate-y-0.5"
          >
            Réserver un créneau
          </Link>
        </div>
      </section>

      {/* About + Contact */}
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[1.2fr_0.8fr] lg:px-10">
        <div className="space-y-8">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.35em] text-accent">
              À propos de moi
            </p>
            <h2 className="font-display text-3xl">Mon parcours en quelques mots</h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              Encré dans le monde du travail depuis mes 18 ans, j'ai pu
              développer mes compétences dans le commerce et la relation
              client. Depuis 4 ans, je me suis spécialisé dans le domaine du
              maquillage et j'en ai fait mon métier — d'abord en boutique chez
              KIKO Milano et Nocibé, aujourd'hui en tant qu'artiste freelance.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-accent">
              Compétences
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {SKILLS.map((skill) => (
                <li
                  key={skill}
                  className="flex items-start gap-2 text-sm text-foreground/90"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-8 text-sm">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Langues
              </p>
              <p className="mt-1">Français · Anglais</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Expérience
              </p>
              <p className="mt-1">4+ ans en maquillage professionnel</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
          <p className="text-xs uppercase tracking-[0.35em] text-accent">
            Contact
          </p>
          <h3 className="mt-2 font-display text-2xl">Coordonnées</h3>
          <div className="mt-6 space-y-5 text-sm">
            <a href="tel:0662336279" className="flex items-center gap-3 text-foreground/90 hover:text-accent">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-accent">
                ☏
              </span>
              06 62 33 62 79
            </a>
            <a href="mailto:ju.hue@outlook.fr" className="flex items-center gap-3 text-foreground/90 hover:text-accent">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-accent">
                ✉
              </span>
              ju.hue@outlook.fr
            </a>
            <div className="flex items-start gap-3 text-foreground/90">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-secondary text-accent">
                ⚲
              </span>
              <span>
                9 Bis rue Auguste Gal
                <br />
                06300 Nice
                <br />
                <span className="text-muted-foreground">
                  Freelance, déplacements à l'extérieur
                </span>
              </span>
            </div>
          </div>
          <Link
            to="/rendez-vous"
            className="mt-8 block rounded-full bg-primary px-6 py-3 text-center text-sm uppercase tracking-[0.15em] text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Prendre rendez-vous
          </Link>
        </div>
      </section>
    </div>
  )
}
