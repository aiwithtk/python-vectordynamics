# python.vectordynamics.fr

Manuel de cours **« Python pour l'IA — cours complet pour débutants »**, en
français, publié par Vector Dynamics. Projet **Next.js + Fumadocs**.

Site en ligne : <https://python.vectordynamics.fr>

## Qu'est-ce que c'est ?

Une documentation de cours rendue avec Fumadocs (Next.js 16) reproduisant la
structure et l'ergonomie du handbook `python.datalumina.com` : sidebar par
chapitres, table des matières, recherche intégrée, mode sombre par défaut,
exemples de code copiables. Le contenu pédagogique est **original et écrit en
français** (aucun contenu Datalumina copié ni traduit — attribution dans le
repo d'origine).

## Arborescence

```
content/docs/              # 79 pages .mdx (une page = une leçon)
├── index.mdx              # Accueil du cours
├── introduction/          # Bienvenue, méthode, pourquoi Python, assistants IA
├── prise-en-main/         # Installer Python, VS Code, premier programme, venv, pip
├── bases/                 # Syntaxe, variables, opérateurs, chaînes, boucles
├── types-de-donnees/      # Nombres, chaînes, booléens
├── flux-de-controle/      # Conditions if
├── structures-de-donnees/ # Listes, dictionnaires, tuples, ensembles
├── fonctions/             # Définition, paramètres, valeurs de retour
├── bibliotheques-apis/    # Modules, APIs, analyse de données
├── python-pratique/       # Structure de projet, chemins, fichiers
├── avance/                # Gestion des erreurs, classes
├── outils/                # Git/GitHub, environnement, Ruff, uv
└── prochaines-etapes/     # Résumé, avis, agents IA
meta.json                  # Ordre et titres de la sidebar (par dossier)
app/                       # Next.js : layout, catch-all /[[...slug]], API recherche
components/mdx.tsx         # Shims des composants Mintlify -> fumadocs-ui
public/images/             # Logo, favicon, illustration (SVG originaux)
```

## Développement local

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # build de production
```

## Déploiement

Déployé sur **Vercel**, connecté au dépôt GitHub : chaque push sur `main`
déclenche un redéploiement. Domaine : `python.vectordynamics.fr`.

## Contribuer

1. Modifier ou ajouter une page `.mdx` dans `content/docs/` (frontmatter
   `title` / `description`, composants : `CardGroup`/`Card`, `Tip`,
   `Warning`, `Info`, `Accordion`, `Tabs`/`Tab` — voir `components/mdx.tsx`).
2. Référencer la page dans le `meta.json` du dossier concerné.
3. Vérifier avec `npm run build`, puis ouvrir une pull request.
