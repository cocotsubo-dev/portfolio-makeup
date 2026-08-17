# AGENTS.md

## Aperçu du projet

Site vitrine et prise de rendez-vous pour Julien Hue, maquilleur professionnel
freelance basé à Nice. Construit avec TanStack Start (React 19 + Vite) et
déployé sur Netlify, avec une base Postgres (Netlify Database) pour stocker
les demandes de rendez-vous.

### Stack technique

| Couche | Techno |
|--------|--------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Style | Tailwind CSS 4 |
| Contenu | Content Collections (markdown typé pour l'expérience/formation) |
| Base de données | Netlify Database (Postgres) via Drizzle ORM |
| Langage | TypeScript strict |
| Déploiement | Netlify |

## Structure

```
├── content/
│   ├── jobs/          # Expériences professionnelles (markdown + frontmatter)
│   └── education/     # Formation (markdown + frontmatter)
├── content-collections.ts   # Schémas Zod pour jobs/education
├── db/
│   ├── schema.ts       # Table `appointments` (Drizzle)
│   └── index.ts        # Client Drizzle (adapter Netlify Database)
├── drizzle.config.ts    # Config Drizzle Kit (sortie vers netlify/database/migrations)
├── netlify/database/migrations/   # Migrations SQL générées, appliquées au déploiement
├── src/
│   ├── components/
│   │   ├── Nav.tsx      # Navigation principale (desktop + mobile)
│   │   └── Footer.tsx   # Pied de page avec coordonnées
│   ├── server/
│   │   └── appointments.functions.ts  # Server functions: créneaux réservés, création de rendez-vous
│   ├── routes/
│   │   ├── __root.tsx      # Layout racine (Nav + Footer)
│   │   ├── index.tsx       # Accueil (hero, à propos, coordonnées)
│   │   ├── prestations.tsx # Grille tarifaire des prestations maquillage
│   │   ├── experiences.tsx # Timeline expériences + formation (depuis content-collections)
│   │   └── rendez-vous.tsx # Formulaire de prise de rendez-vous (agenda)
│   └── styles.css       # Design tokens Tailwind (palette taupe/or, polices Fraunces/Jost)
```

## Concepts clés

### Contenu (expériences et formation)

Les expériences professionnelles et la formation sont des fichiers markdown
dans `content/jobs` et `content/education`, validés par les schémas Zod dans
`content-collections.ts`. Pour ajouter une expérience, créer un nouveau
fichier markdown suivant le même frontmatter.

### Prise de rendez-vous (agenda)

- Les créneaux disponibles sont définis dans `TIME_SLOTS`
  (`src/server/appointments.functions.ts`), de 9h à 18h.
- `getBookedSlots` renvoie les créneaux déjà pris pour une date donnée.
- `createAppointment` valide les champs (Zod) et insère la demande dans la
  table `appointments`, en rejetant les doublons de créneau.
- Toute modification du schéma `db/schema.ts` nécessite une nouvelle
  migration générée avec `npx drizzle-kit generate --name <description>`.

## Conventions

- Composants en PascalCase, utilitaires en camelCase, routes en kebab-case.
- Classes Tailwind ; `cn()` (`src/lib/utils.ts`) pour fusionner des classes
  conditionnelles.
- TypeScript strict, imports typés avec `type`, alias `@/*` vers `src/*`.

## Variables d'environnement

Aucune variable d'environnement n'est requise : la connexion à Netlify
Database est configurée automatiquement par la plateforme.
