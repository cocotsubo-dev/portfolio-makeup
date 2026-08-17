export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-secondary/40">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 lg:flex-row lg:items-start lg:justify-between lg:px-10">
        <div className="space-y-2">
          <p className="font-display text-xl">Julien Hue</p>
          <p className="max-w-xs text-sm text-muted-foreground">
            Maquilleur professionnel freelance, disponible à Nice et aux
            alentours pour vos événements, en institut ou à domicile.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div className="space-y-2">
            <p className="uppercase tracking-[0.2em] text-xs text-accent">
              Contact
            </p>
            <a href="tel:0662336279" className="block text-muted-foreground hover:text-foreground">
              06 62 33 62 79
            </a>
            <a href="mailto:ju.hue@outlook.fr" className="block text-muted-foreground hover:text-foreground">
              ju.hue@outlook.fr
            </a>
          </div>
          <div className="space-y-2">
            <p className="uppercase tracking-[0.2em] text-xs text-accent">
              Zone
            </p>
            <p className="text-muted-foreground">
              9 Bis rue Auguste Gal
              <br />
              06300 Nice
            </p>
          </div>
          <div className="space-y-2">
            <p className="uppercase tracking-[0.2em] text-xs text-accent">
              Navigation
            </p>
            <a href="/prestations" className="block text-muted-foreground hover:text-foreground">
              Prestations
            </a>
            <a href="/rendez-vous" className="block text-muted-foreground hover:text-foreground">
              Rendez-vous
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/60 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Julien Hue — Maquilleur professionnel freelance
      </div>
    </footer>
  )
}
