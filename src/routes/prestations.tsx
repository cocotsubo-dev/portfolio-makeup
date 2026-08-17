import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/prestations')({
  component: Prestations,
})

const CATEGORIES = [
  {
    title: 'Maquillage événementiel',
    description:
      'Pour vos soirées, cocktails, séances photo ou tournages, en institut ou à domicile.',
    items: [
      { name: 'Maquillage soirée / événement', price: '55 €', duration: '45 min' },
      { name: 'Maquillage jour, naturel', price: '38 €', duration: '30 min' },
      { name: 'Maquillage shooting photo / vidéo', price: '75 €', duration: '1 h' },
    ],
  },
  {
    title: 'Mariage',
    description:
      "Prestation complète pour le plus beau jour, avec essai préalable pour valider le rendu ensemble.",
    items: [
      { name: "Essai maquillage mariée", price: '48 €', duration: '1 h' },
      { name: 'Maquillage mariée jour J', price: '120 €', duration: '1 h 15' },
      { name: 'Maquillage témoins / invitées', price: '42 € / pers.', duration: '30 min' },
    ],
  },
  {
    title: 'Coaching & conseil',
    description:
      "Apprenez à réaliser vos propres maquillages ou repartez avec une routine adaptée à votre peau.",
    items: [
      { name: 'Coaching make-up individuel', price: '65 €', duration: '1 h 30' },
      { name: 'Conseil skincare & routine', price: '30 €', duration: '30 min' },
      { name: 'Atelier make-up entre amies (2 à 5 pers.)', price: '35 € / pers.', duration: '2 h' },
    ],
  },
]

function Prestations() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">
          Prestations
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">
          Un maquillage pensé pour chaque moment
        </h1>
        <p className="leading-relaxed text-muted-foreground">
          Toutes les prestations sont proposées en freelance, à domicile, sur
          votre lieu d'événement ou en institut partenaire dans la région
          niçoise. Les tarifs sont donnés à titre indicatif et ajustés sur
          devis selon le déplacement et la complexité du maquillage.
        </p>
      </div>

      <div className="mt-16 space-y-16">
        {CATEGORIES.map((category, index) => (
          <section key={category.title} className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="space-y-3 lg:sticky lg:top-28 lg:self-start">
              <span className="font-display text-5xl text-accent/50">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h2 className="font-display text-2xl">{category.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {category.description}
              </p>
            </div>

            <div className="space-y-px overflow-hidden rounded-2xl border border-border">
              {category.items.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col gap-1 bg-card p-6 transition-colors hover:bg-secondary/50 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      {item.duration}
                    </p>
                  </div>
                  <p className="font-display text-xl text-primary">
                    {item.price}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-20 flex flex-col items-start gap-4 rounded-2xl bg-primary px-8 py-10 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-display text-2xl">
            Une envie précise, un événement particulier ?
          </h3>
          <p className="mt-1 text-primary-foreground/80">
            Déplacement possible partout autour de Nice — devis personnalisé
            sur simple demande.
          </p>
        </div>
        <Link
          to="/rendez-vous"
          className="shrink-0 rounded-full bg-primary-foreground px-7 py-3 text-sm uppercase tracking-[0.15em] text-primary transition-transform hover:-translate-y-0.5"
        >
          Prendre rendez-vous
        </Link>
      </div>
    </div>
  )
}
