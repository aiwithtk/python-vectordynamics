import type * as PageTree from 'fumadocs-core/page-tree';

type GroupDef = {
  label: string;
  pages: { title: string; url: string }[];
};

type TabDef = {
  id: string;
  name: string;
  description: string;
  indexUrl: string;
  groups: GroupDef[];
};

const tabsConfig: TabDef[] = [
  {
    id: 'introduction',
    name: 'Introduction',
    description: 'Découvrir le cours et la méthode',
    indexUrl: '/',
    groups: [
      {
        label: 'Commencer ici',
        pages: [
          { title: 'Introduction', url: '/' },
          { title: 'Vue d’ensemble', url: '/introduction' },
          { title: 'Bienvenue dans le cours', url: '/introduction/bienvenue' },
          { title: 'Ce cours est-il pour toi ?', url: '/introduction/pour-qui' },
        ],
      },
      {
        label: 'Guide du cours',
        pages: [{ title: 'Comment suivre ce cours', url: '/introduction/comment-suivre' }],
      },
      {
        label: 'Avant de commencer',
        pages: [
          { title: 'Pourquoi Python', url: '/introduction/pourquoi-python' },
          { title: 'Assistants IA', url: '/introduction/assistants-ia' },
        ],
      },
    ],
  },
  {
    id: 'prise-en-main',
    name: 'Prise en main',
    description: 'Installer Python, VS Code et ton environnement',
    indexUrl: '/prise-en-main',
    groups: [
      {
        label: 'Installation Python',
        pages: [
          { title: 'Prise en main', url: '/prise-en-main' },
          { title: 'Qu’est-ce que Python', url: '/prise-en-main/quest-ce-que-python' },
          { title: 'Installer Python', url: '/prise-en-main/installer-python' },
        ],
      },
      {
        label: 'Guides par système',
        pages: [
          { title: 'Installer sur Windows', url: '/prise-en-main/installer-python-windows' },
          { title: 'Installer sur macOS', url: '/prise-en-main/installer-python-macos' },
          { title: 'Installer sur Linux', url: '/prise-en-main/installer-python-linux' },
        ],
      },
      {
        label: 'Éditeur de code',
        pages: [
          { title: 'Pourquoi VS Code', url: '/prise-en-main/vscode-introduction' },
          { title: 'Installer VS Code', url: '/prise-en-main/installer-vscode' },
          { title: 'Créer des projets', url: '/prise-en-main/creer-projets' },
          { title: 'Premier fichier Python', url: '/prise-en-main/premier-fichier' },
        ],
      },
      {
        label: 'Ressources',
        pages: [{ title: 'Ressources du cours', url: '/prise-en-main/ressources' }],
      },
      {
        label: 'Environnement Python',
        pages: [
          { title: 'Environnements virtuels', url: '/prise-en-main/environnements-virtuels' },
          { title: 'Packages et pip', url: '/prise-en-main/packages-pip' },
          { title: 'Python interactif', url: '/prise-en-main/python-interactif' },
        ],
      },
    ],
  },
  {
    id: 'bases-python',
    name: 'Bases de Python',
    description: 'Variables, types, conditions, boucles et structures',
    indexUrl: '/bases',
    groups: [
      {
        label: 'Bien démarrer',
        pages: [
          { title: 'Les bases de Python', url: '/bases' },
          { title: 'Intro à la programmation', url: '/bases/quest-ce-que-programmer' },
          { title: 'Syntaxe Python', url: '/bases/syntaxe' },
          { title: 'Comprendre les erreurs', url: '/bases/erreurs' },
          { title: 'Formatage du code', url: '/bases/formatage' },
          { title: 'Les variables', url: '/bases/variables' },
          { title: 'Les commentaires', url: '/bases/commentaires' },
        ],
      },
      {
        label: 'Types de données',
        pages: [
          { title: 'Types de données', url: '/types-de-donnees' },
          { title: 'Nombres', url: '/types-de-donnees/nombres' },
          { title: 'Chaînes de caractères', url: '/types-de-donnees/chaines' },
          { title: 'Booléens', url: '/types-de-donnees/booleens' },
        ],
      },
      {
        label: 'Manipuler les données',
        pages: [
          { title: 'Opérateurs', url: '/bases/operateurs' },
          { title: 'Manipulation de chaînes', url: '/bases/manipulation-chaines' },
        ],
      },
      {
        label: 'Flux de contrôle',
        pages: [
          { title: 'Flux de contrôle', url: '/flux-de-controle' },
          { title: 'Conditions if', url: '/flux-de-controle/conditions-if' },
          { title: 'Boucles', url: '/bases/boucles' },
        ],
      },
      {
        label: 'Structures de données',
        pages: [
          { title: 'Structures de données', url: '/structures-de-donnees' },
          { title: 'Listes', url: '/structures-de-donnees/listes' },
          { title: 'Dictionnaires', url: '/structures-de-donnees/dictionnaires' },
          { title: 'Tuples', url: '/structures-de-donnees/tuples' },
          { title: 'Ensembles (sets)', url: '/structures-de-donnees/ensembles' },
        ],
      },
    ],
  },
  {
    id: 'construire-programmes',
    name: 'Programmes',
    description: 'Fonctions, APIs, projets, erreurs et classes',
    indexUrl: '/fonctions',
    groups: [
      {
        label: 'Fonctions',
        pages: [
          { title: 'Les fonctions', url: '/fonctions' },
          { title: 'Définir une fonction', url: '/fonctions/definir-fonctions' },
          { title: 'Paramètres', url: '/fonctions/parametres' },
          { title: 'Valeurs de retour', url: '/fonctions/valeurs-retour' },
        ],
      },
      {
        label: 'Outils externes & APIs',
        pages: [
          { title: 'Bibliothèques et API', url: '/bibliotheques-apis' },
          { title: 'Importer des modules', url: '/bibliotheques-apis/importer-modules' },
          { title: 'Consommer une API', url: '/bibliotheques-apis/consommer-une-api' },
          { title: 'Analyser des données', url: '/bibliotheques-apis/analyser-donnees' },
        ],
      },
      {
        label: 'Python pratique',
        pages: [
          { title: 'Python pratique', url: '/python-pratique' },
          { title: 'Structure de projet', url: '/python-pratique/structure-projet' },
          { title: 'Chemins Python', url: '/python-pratique/chemins-python' },
          { title: 'Travailler avec des fichiers', url: '/python-pratique/fichiers' },
          { title: 'Organiser son code', url: '/python-pratique/organiser-code' },
        ],
      },
      {
        label: 'Gestion des erreurs',
        pages: [
          { title: 'Gestion des erreurs', url: '/avance/gestion-erreurs' },
          { title: 'Try et except', url: '/avance/gestion-erreurs/try-except' },
          { title: 'Erreurs courantes', url: '/avance/gestion-erreurs/erreurs-courantes' },
        ],
      },
      {
        label: 'Classes',
        pages: [
          { title: 'Les classes', url: '/avance/classes' },
          { title: 'Première classe', url: '/avance/classes/premiere-classe' },
          { title: 'Méthodes et attributs', url: '/avance/classes/methodes-attributs' },
          { title: 'Héritage', url: '/avance/classes/heritage' },
          { title: 'Quand utiliser les classes', url: '/avance/classes/quand-utiliser' },
        ],
      },
    ],
  },
  {
    id: 'outils',
    name: 'Outils',
    description: 'Git, .env, Ruff et uv pour travailler comme un pro',
    indexUrl: '/outils',
    groups: [
      {
        label: 'Introduction',
        pages: [{ title: 'Outils essentiels', url: '/outils' }],
      },
      {
        label: 'Git & GitHub',
        pages: [
          { title: 'Git et GitHub', url: '/outils/git' },
          { title: 'Contrôle de version', url: '/outils/git/controle-version' },
          { title: 'Compte GitHub', url: '/outils/git/compte-github' },
          { title: 'Cloner et créer un dépôt', url: '/outils/git/cloner-creer' },
          { title: 'Git dans VS Code', url: '/outils/git/vscode-git' },
        ],
      },
      {
        label: 'Environnement & secrets',
        pages: [
          { title: 'Environnement et secrets', url: '/outils/environnement' },
          {
            title: 'Variables d’environnement',
            url: '/outils/environnement/variables-environnement',
          },
          { title: 'Utiliser les fichiers .env', url: '/outils/environnement/fichiers-env' },
        ],
      },
      {
        label: 'Qualité de code',
        pages: [{ title: 'Formater avec Ruff', url: '/outils/qualite-code' }],
      },
      {
        label: 'Python moderne',
        pages: [
          { title: 'Dépendances modernes', url: '/outils/dependances' },
          { title: 'Pourquoi uv ?', url: '/outils/dependances/pourquoi-uv' },
          { title: 'Utiliser uv', url: '/outils/dependances/utiliser-uv' },
          { title: 'Flux de travail complet', url: '/outils/dependances/setup-complet' },
        ],
      },
    ],
  },
  {
    id: 'prochaines-etapes',
    name: 'Prochaines étapes',
    description: 'Continuer vers les agents IA et les projets complets',
    indexUrl: '/prochaines-etapes/resume',
    groups: [
      {
        label: 'Continuer d’apprendre',
        pages: [
          { title: 'Résumé du cours', url: '/prochaines-etapes/resume' },
          { title: 'Donner ton avis', url: '/prochaines-etapes/laisser-un-avis' },
          { title: 'Construire des agents IA', url: '/prochaines-etapes/agents-ia' },
        ],
      },
    ],
  },
];

export function buildCoursePageTree(): PageTree.Root {
  const children: PageTree.Node[] = tabsConfig.map((tab) => {
    const folderChildren: PageTree.Node[] = [];
    for (const group of tab.groups) {
      folderChildren.push({
        type: 'separator',
        name: group.label,
      });
      for (const p of group.pages) {
        folderChildren.push({
          type: 'page',
          name: p.title,
          url: p.url,
        });
      }
    }

    return {
      type: 'folder',
      root: true,
      name: tab.name,
      description: tab.description,
      index: {
        type: 'page',
        name: tab.name,
        url: tab.indexUrl,
      },
      children: folderChildren,
    };
  });

  return {
    name: "Python pour l'IA",
    children,
  };
}

const eyebrowByUrl = new Map<string, string>();
for (const tab of tabsConfig) {
  for (const group of tab.groups) {
    for (const p of group.pages) {
      eyebrowByUrl.set(p.url, group.label);
    }
  }
}

export function getSectionEyebrow(url: string): string | undefined {
  return eyebrowByUrl.get(url);
}
