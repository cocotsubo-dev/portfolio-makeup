import { createFileRoute } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'

export const Route = createFileRoute('/experiences')({
  component: Experiences,
})

function sortByStartDateDesc<T extends { startDate: string }>(items: T[]) {
  return [...items].sort((a, b) => b.startDate.localeCompare(a.startDate))
}

function Experiences() {
  const jobs = sortByStartDateDesc(allJobs)
  const educations = sortByStartDateDesc(allEducations)

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 lg:px-10 lg:py-24">
      <div className="max-w-2xl space-y-4">
        <p className="text-xs uppercase tracking-[0.35em] text-accent">
          Parcours
        </p>
        <h1 className="font-display text-4xl sm:text-5xl">
          Expériences &amp; formation
        </h1>
        <p className="leading-relaxed text-muted-foreground">
          Du commerce à la vente spécialisée en maquillage, un parcours
          construit boutique après boutique, aujourd'hui prolongé en tant
          qu'artiste freelance.
        </p>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-2xl">Expérience professionnelle</h2>
        <div className="relative mt-10 space-y-10 border-l border-border pl-8">
          {jobs.map((job) => (
            <article key={job.jobTitle} className="relative">
              <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                {job.startDate} — {job.endDate ?? "aujourd'hui"}
              </p>
              <h3 className="mt-1 font-display text-xl">{job.jobTitle}</h3>
              <p className="text-sm font-medium text-foreground/80">
                {job.company} · {job.location}
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {job.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {job.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}

          <article className="relative">
            <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-primary" />
            <p className="text-xs uppercase tracking-[0.2em] text-primary">
              Aujourd'hui
            </p>
            <h3 className="mt-1 font-display text-xl">
              Maquilleur professionnel freelance
            </h3>
            <p className="text-sm font-medium text-foreground/80">
              Indépendant · Nice et alentours, déplacements à l'extérieur
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Après plusieurs années en boutique, je maquille désormais en
              toute autonomie, à domicile, en institut partenaire ou sur le
              lieu de vos événements.
            </p>
          </article>
        </div>
      </section>

      <section className="mt-20">
        <h2 className="font-display text-2xl">Formation</h2>
        <div className="relative mt-10 space-y-10 border-l border-border pl-8">
          {educations.map((education) => (
            <article key={education.school + education.startDate} className="relative">
              <span className="absolute -left-[2.35rem] top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
              <p className="text-xs uppercase tracking-[0.2em] text-accent">
                {education.startDate} — {education.endDate}
              </p>
              <h3 className="mt-1 font-display text-xl">{education.school}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {education.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
