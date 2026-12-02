import type { ReactNode } from 'react';
import type * as PageTree from 'fumadocs-core/page-tree';
import {
  AlertTriangle,
  AppWindow,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Box,
  Boxes,
  Braces,
  Brackets,
  Bug,
  Calculator,
  CheckCircle2,
  CircleHelp,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  Download,
  FileCode2,
  FileKey2,
  FileText,
  FolderGit2,
  FolderOpen,
  FolderTree,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  GitMerge,
  Hand,
  Hash,
  House,
  KeyRound,
  Laptop,
  Layers,
  List,
  Lock,
  Map as MapIcon,
  MessageSquare,
  MessageSquareText,
  Package,
  Play,
  Repeat,
  Rocket,
  Route,
  Scale,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  SquareCode,
  SquareFunction,
  SquareTerminal,
  Terminal,
  ToggleRight,
  Type,
  UserCheck,
  Variable,
  Wrench,
  Zap,
} from 'lucide-react';
import { PythonIcon } from '@/components/python-icon';

type PageDef = {
  title: string;
  url: string;
  icon: ReactNode;
};

type GroupDef = {
  label: string;
  pages: PageDef[];
};

type TabDef = {
  id: string;
  name: string;
  description: string;
  indexUrl: string;
  icon: ReactNode;
  groups: GroupDef[];
};

const tabsConfig: TabDef[] = [
  {
    id: 'introduction',
    name: 'Introduction',
    description: 'Découvrir le cours et la méthode',
    indexUrl: '/',
    icon: <Compass className="size-4" />,
    groups: [
      {
        label: 'Commencer ici',
        pages: [
          { title: 'Introduction', url: '/', icon: <House className="size-4" /> },
          { title: 'Vue d’ensemble', url: '/introduction', icon: <BookOpen className="size-4" /> },
          { title: 'Bienvenue dans le cours', url: '/introduction/bienvenue', icon: <Hand className="size-4" /> },
          { title: 'Ce cours est-il pour toi ?', url: '/introduction/pour-qui', icon: <UserCheck className="size-4" /> },
        ],
      },
      {
        label: 'Guide du cours',
        pages: [
          { title: 'Comment suivre ce cours', url: '/introduction/comment-suivre', icon: <MapIcon className="size-4" /> },
        ],
      },
      {
        label: 'Avant de commencer',
        pages: [
          { title: 'Pourquoi Python', url: '/introduction/pourquoi-python', icon: <PythonIcon className="size-4" /> },
          { title: 'Assistants IA', url: '/introduction/assistants-ia', icon: <Bot className="size-4" /> },
        ],
      },
    ],
  },
  {
    id: 'prise-en-main',
    name: 'Prise en main',
    description: 'Installer Python, VS Code et ton environnement',
    indexUrl: '/prise-en-main',
    icon: <Rocket className="size-4" />,
    groups: [
      {
        label: 'Installation Python',
        pages: [
          { title: 'Prise en main', url: '/prise-en-main', icon: <Rocket className="size-4" /> },
          { title: 'Qu’est-ce que Python', url: '/prise-en-main/quest-ce-que-python', icon: <PythonIcon className="size-4" /> },
          { title: 'Installer Python', url: '/prise-en-main/installer-python', icon: <Download className="size-4" /> },
        ],
      },
      {
        label: 'Guides par système',
        pages: [
          { title: 'Installer sur Windows', url: '/prise-en-main/installer-python-windows', icon: <AppWindow className="size-4" /> },
          { title: 'Installer sur macOS', url: '/prise-en-main/installer-python-macos', icon: <Laptop className="size-4" /> },
          { title: 'Installer sur Linux', url: '/prise-en-main/installer-python-linux', icon: <Terminal className="size-4" /> },
        ],
      },
      {
        label: 'Éditeur de code',
        pages: [
          { title: 'Pourquoi VS Code', url: '/prise-en-main/vscode-introduction', icon: <SquareCode className="size-4" /> },
          { title: 'Installer VS Code', url: '/prise-en-main/installer-vscode', icon: <Download className="size-4" /> },
          { title: 'Créer des projets', url: '/prise-en-main/creer-projets', icon: <FolderOpen className="size-4" /> },
          { title: 'Premier fichier Python', url: '/prise-en-main/premier-fichier', icon: <FileCode2 className="size-4" /> },
        ],
      },
      {
        label: 'Ressources',
        pages: [
          { title: 'Ressources du cours', url: '/prise-en-main/ressources', icon: <BookOpen className="size-4" /> },
        ],
      },
      {
        label: 'Environnement Python',
        pages: [
          { title: 'Environnements virtuels', url: '/prise-en-main/environnements-virtuels', icon: <Boxes className="size-4" /> },
          { title: 'Packages et pip', url: '/prise-en-main/packages-pip', icon: <Package className="size-4" /> },
          { title: 'Python interactif', url: '/prise-en-main/python-interactif', icon: <Play className="size-4" /> },
        ],
      },
    ],
  },
  {
    id: 'bases-python',
    name: 'Bases de Python',
    description: 'Variables, types, conditions, boucles et structures',
    indexUrl: '/bases',
    icon: <PythonIcon className="size-4" />,
    groups: [
      {
        label: 'Bien démarrer',
        pages: [
          { title: 'Les bases de Python', url: '/bases', icon: <Code2 className="size-4" /> },
          { title: 'Intro à la programmation', url: '/bases/quest-ce-que-programmer', icon: <Cpu className="size-4" /> },
          { title: 'Syntaxe Python', url: '/bases/syntaxe', icon: <FileCode2 className="size-4" /> },
          { title: 'Comprendre les erreurs', url: '/bases/erreurs', icon: <Bug className="size-4" /> },
          { title: 'Formatage du code', url: '/bases/formatage', icon: <SlidersHorizontal className="size-4" /> },
          { title: 'Les variables', url: '/bases/variables', icon: <Variable className="size-4" /> },
          { title: 'Les commentaires', url: '/bases/commentaires', icon: <MessageSquareText className="size-4" /> },
        ],
      },
      {
        label: 'Types de données',
        pages: [
          { title: 'Types de données', url: '/types-de-donnees', icon: <Box className="size-4" /> },
          { title: 'Nombres', url: '/types-de-donnees/nombres', icon: <Hash className="size-4" /> },
          { title: 'Chaînes de caractères', url: '/types-de-donnees/chaines', icon: <Type className="size-4" /> },
          { title: 'Booléens', url: '/types-de-donnees/booleens', icon: <ToggleRight className="size-4" /> },
        ],
      },
      {
        label: 'Manipuler les données',
        pages: [
          { title: 'Opérateurs', url: '/bases/operateurs', icon: <Calculator className="size-4" /> },
          { title: 'Manipulation de chaînes', url: '/bases/manipulation-chaines', icon: <Type className="size-4" /> },
        ],
      },
      {
        label: 'Flux de contrôle',
        pages: [
          { title: 'Flux de contrôle', url: '/flux-de-controle', icon: <GitBranch className="size-4" /> },
          { title: 'Conditions if', url: '/flux-de-controle/conditions-if', icon: <Scale className="size-4" /> },
          { title: 'Boucles', url: '/bases/boucles', icon: <Repeat className="size-4" /> },
        ],
      },
      {
        label: 'Structures de données',
        pages: [
          { title: 'Structures de données', url: '/structures-de-donnees', icon: <Database className="size-4" /> },
          { title: 'Listes', url: '/structures-de-donnees/listes', icon: <List className="size-4" /> },
          { title: 'Dictionnaires', url: '/structures-de-donnees/dictionnaires', icon: <Braces className="size-4" /> },
          { title: 'Tuples', url: '/structures-de-donnees/tuples', icon: <Brackets className="size-4" /> },
          { title: 'Ensembles (sets)', url: '/structures-de-donnees/ensembles', icon: <Boxes className="size-4" /> },
        ],
      },
    ],
  },
  {
    id: 'construire-programmes',
    name: 'Programmes',
    description: 'Fonctions, APIs, projets, erreurs et classes',
    indexUrl: '/fonctions',
    icon: <Layers className="size-4" />,
    groups: [
      {
        label: 'Fonctions',
        pages: [
          { title: 'Les fonctions', url: '/fonctions', icon: <SquareFunction className="size-4" /> },
          { title: 'Définir une fonction', url: '/fonctions/definir-fonctions', icon: <Code2 className="size-4" /> },
          { title: 'Paramètres', url: '/fonctions/parametres', icon: <SlidersHorizontal className="size-4" /> },
          { title: 'Valeurs de retour', url: '/fonctions/valeurs-retour', icon: <ArrowUpRight className="size-4" /> },
        ],
      },
      {
        label: 'Outils externes & APIs',
        pages: [
          { title: 'Bibliothèques et API', url: '/bibliotheques-apis', icon: <Cloud className="size-4" /> },
          { title: 'Importer des modules', url: '/bibliotheques-apis/importer-modules', icon: <Package className="size-4" /> },
          { title: 'Consommer une API', url: '/bibliotheques-apis/consommer-une-api', icon: <Cloud className="size-4" /> },
          { title: 'Analyser des données', url: '/bibliotheques-apis/analyser-donnees', icon: <BarChart3 className="size-4" /> },
        ],
      },
      {
        label: 'Python pratique',
        pages: [
          { title: 'Python pratique', url: '/python-pratique', icon: <SquareTerminal className="size-4" /> },
          { title: 'Structure de projet', url: '/python-pratique/structure-projet', icon: <FolderTree className="size-4" /> },
          { title: 'Chemins Python', url: '/python-pratique/chemins-python', icon: <Route className="size-4" /> },
          { title: 'Travailler avec des fichiers', url: '/python-pratique/fichiers', icon: <FileText className="size-4" /> },
          { title: 'Organiser son code', url: '/python-pratique/organiser-code', icon: <Layers className="size-4" /> },
        ],
      },
      {
        label: 'Gestion des erreurs',
        pages: [
          { title: 'Gestion des erreurs', url: '/avance/gestion-erreurs', icon: <ShieldAlert className="size-4" /> },
          { title: 'Try et except', url: '/avance/gestion-erreurs/try-except', icon: <AlertTriangle className="size-4" /> },
          { title: 'Erreurs courantes', url: '/avance/gestion-erreurs/erreurs-courantes', icon: <Bug className="size-4" /> },
        ],
      },
      {
        label: 'Classes',
        pages: [
          { title: 'Les classes', url: '/avance/classes', icon: <Box className="size-4" /> },
          { title: 'Première classe', url: '/avance/classes/premiere-classe', icon: <Code2 className="size-4" /> },
          { title: 'Méthodes et attributs', url: '/avance/classes/methodes-attributs', icon: <SlidersHorizontal className="size-4" /> },
          { title: 'Héritage', url: '/avance/classes/heritage', icon: <GitMerge className="size-4" /> },
          { title: 'Quand utiliser les classes', url: '/avance/classes/quand-utiliser', icon: <CircleHelp className="size-4" /> },
        ],
      },
    ],
  },
  {
    id: 'outils',
    name: 'Outils',
    description: 'Git, .env, Ruff et uv pour travailler comme un pro',
    indexUrl: '/outils',
    icon: <Wrench className="size-4" />,
    groups: [
      {
        label: 'Introduction',
        pages: [{ title: 'Outils essentiels', url: '/outils', icon: <Wrench className="size-4" /> }],
      },
      {
        label: 'Git & GitHub',
        pages: [
          { title: 'Git et GitHub', url: '/outils/git', icon: <FolderGit2 className="size-4" /> },
          { title: 'Contrôle de version', url: '/outils/git/controle-version', icon: <GitCommitHorizontal className="size-4" /> },
          { title: 'Compte GitHub', url: '/outils/git/compte-github', icon: <UserCheck className="size-4" /> },
          { title: 'Cloner et créer un dépôt', url: '/outils/git/cloner-creer', icon: <GitFork className="size-4" /> },
          { title: 'Git dans VS Code', url: '/outils/git/vscode-git', icon: <SquareCode className="size-4" /> },
        ],
      },
      {
        label: 'Environnement & secrets',
        pages: [
          { title: 'Environnement et secrets', url: '/outils/environnement', icon: <Lock className="size-4" /> },
          {
            title: 'Variables d’environnement',
            url: '/outils/environnement/variables-environnement',
            icon: <KeyRound className="size-4" />,
          },
          { title: 'Utiliser les fichiers .env', url: '/outils/environnement/fichiers-env', icon: <FileKey2 className="size-4" /> },
        ],
      },
      {
        label: 'Qualité de code',
        pages: [{ title: 'Formater avec Ruff', url: '/outils/qualite-code', icon: <Sparkles className="size-4" /> }],
      },
      {
        label: 'Python moderne',
        pages: [
          { title: 'Dépendances modernes', url: '/outils/dependances', icon: <Zap className="size-4" /> },
          { title: 'Pourquoi uv ?', url: '/outils/dependances/pourquoi-uv', icon: <Zap className="size-4" /> },
          { title: 'Utiliser uv', url: '/outils/dependances/utiliser-uv', icon: <Terminal className="size-4" /> },
          { title: 'Flux de travail complet', url: '/outils/dependances/setup-complet', icon: <CheckCircle2 className="size-4" /> },
        ],
      },
    ],
  },
  {
    id: 'prochaines-etapes',
    name: 'Prochaines étapes',
    description: 'Continuer vers les agents IA et les projets complets',
    indexUrl: '/prochaines-etapes/resume',
    icon: <Sparkles className="size-4" />,
    groups: [
      {
        label: 'Continuer d’apprendre',
        pages: [
          { title: 'Résumé du cours', url: '/prochaines-etapes/resume', icon: <CheckCircle2 className="size-4" /> },
          { title: 'Donner ton avis', url: '/prochaines-etapes/laisser-un-avis', icon: <MessageSquare className="size-4" /> },
          { title: 'Construire des agents IA', url: '/prochaines-etapes/agents-ia', icon: <Bot className="size-4" /> },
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
        $id: `${tab.id}:sep:${group.label}`,
        type: 'separator',
        name: group.label,
      });
      for (const p of group.pages) {
        folderChildren.push({
          $id: `${tab.id}:page:${p.url}`,
          type: 'page',
          name: p.title,
          url: p.url,
          icon: p.icon,
        });
      }
    }

    return {
      $id: `tab:${tab.id}`,
      type: 'folder',
      root: true,
      name: tab.name,
      description: tab.description,
      icon: tab.icon,
      index: {
        $id: `${tab.id}:index`,
        type: 'page',
        name: tab.name,
        url: tab.indexUrl,
      },
      children: folderChildren,
    };
  });

  return {
    $id: 'course-root',
    name: "Vector Dynamics · Python pour l'IA",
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
