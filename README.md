# Julien Hue — Maquilleur Professionnel

Site vitrine pour Julien Hue, maquilleur professionnel freelance basé à Nice.
Il présente son parcours, ses prestations de maquillage et permet à ses
client(e)s de prendre rendez-vous en ligne.

## Fonctionnalités

- Page d'accueil avec présentation, compétences et coordonnées
- Page **Prestations** : grille tarifaire des services de maquillage
  (événementiel, mariage, coaching)
- Page **Parcours** : expériences professionnelles et formation, générées
  depuis des fichiers markdown
- Page **Rendez-vous** : agenda en ligne avec créneaux horaires disponibles,
  les demandes sont enregistrées dans une base de données Postgres

## Stack technique

- [TanStack Start](https://tanstack.com/start) (React 19 + Vite 7)
- Tailwind CSS 4
- Content Collections (contenu markdown typé)
- Netlify Database (Postgres) + Drizzle ORM pour les rendez-vous
- Déploiement sur Netlify

## Développement local

```bash
pnpm install
pnpm dev
```

L'application est disponible sur `http://localhost:3000`.

Pour tester avec l'émulation complète des fonctionnalités Netlify (dont la
base de données), utiliser la CLI Netlify :

```bash
netlify dev
```

## Ajouter une expérience ou une formation

Ajouter un fichier markdown dans `content/jobs/` ou `content/education/` en
suivant le frontmatter des fichiers existants — la page **Parcours** se met
à jour automatiquement.

## Base de données

Le schéma des rendez-vous est défini dans `db/schema.ts`. Toute modification
du schéma nécessite de générer une nouvelle migration :

```bash
npx drizzle-kit generate --name <description>
```

Les migrations sont appliquées automatiquement par Netlify au déploiement.
