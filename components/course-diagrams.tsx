import type { ReactNode } from 'react';
import {
  ArrowRight,
  Bot,
  Box,
  Braces,
  Brackets,
  CheckCircle2,
  Cloud,
  Code2,
  Compass,
  Cpu,
  Database,
  FileCode2,
  FolderGit2,
  GitCommitHorizontal,
  Globe,
  HardDrive,
  Hash,
  Layers,
  List,
  Lock,
  Play,
  Repeat,
  Rocket,
  Server,
  Sparkles,
  Terminal,
  ToggleRight,
  Type,
  Wrench,
} from 'lucide-react';

import { PythonIcon } from '@/components/python-icon';

export type DiagramName =
  | 'roadmap'
  | 'variables'
  | 'data-types'
  | 'control-flow'
  | 'data-structures'
  | 'functions'
  | 'api-flow'
  | 'venv'
  | 'git-workflow'
  | 'ai-agent';

function DiagramFrame({
  eyebrow,
  title,
  caption,
  children,
}: {
  eyebrow: string;
  title: string;
  caption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="not-prose my-7 overflow-hidden rounded-2xl border border-fd-border bg-fd-card shadow-xs">
      <div className="flex items-start justify-between gap-3 border-b border-fd-border bg-fd-muted/45 px-5 py-3">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-fd-primary">
            {eyebrow}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-fd-foreground">{title}</p>
        </div>
        <span className="hidden shrink-0 items-center gap-1.5 rounded-full border border-fd-border bg-fd-card px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fd-muted-foreground sm:inline-flex">
          <PythonIcon className="size-3" />
          Vector Dynamics
        </span>
      </div>
      <div className="diagram-grid p-5 sm:p-6">{children}</div>
      {caption && (
        <figcaption className="border-t border-fd-border bg-fd-muted/25 px-5 py-2.5 text-xs text-fd-muted-foreground">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

function RoadmapDiagram() {
  const steps = [
    { num: '01', title: 'Introduction', sub: 'Méthode & outils IA', icon: Compass },
    { num: '02', title: 'Prise en main', sub: 'Python, VS Code, venv', icon: Terminal },
    { num: '03', title: 'Bases Python', sub: 'Types, boucles, listes', icon: Code2 },
    { num: '04', title: 'Programmes', sub: 'Fonctions, APIs, classes', icon: Layers },
    { num: '05', title: 'Outils pro', sub: 'Git, .env, Ruff, uv', icon: Wrench },
    { num: '06', title: 'Agents IA', sub: 'Projets concrets', icon: Bot },
  ];
  return (
    <DiagramFrame
      eyebrow="Schéma du parcours"
      title="De la première ligne de code aux applications d'IA"
      caption="6 modules progressifs : chaque étape s'appuie sur la précédente."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.num}
              className="flex flex-col gap-2 rounded-xl border border-fd-border bg-fd-card/90 p-3.5"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-8 items-center justify-center rounded-lg border border-fd-primary/25 bg-fd-primary/10 text-fd-primary">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="font-mono text-[11px] font-semibold text-fd-muted-foreground">
                  {s.num}
                </span>
              </div>
              <div>
                <p className="text-sm font-semibold text-fd-foreground">{s.title}</p>
                <p className="mt-0.5 text-xs text-fd-muted-foreground">{s.sub}</p>
              </div>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

function VariablesDiagram() {
  const vars = [
    { name: 'name', value: '"Thierno"', type: 'str' },
    { name: 'age', value: '25', type: 'int' },
    { name: 'height', value: '1.78', type: 'float' },
    { name: 'is_active', value: 'True', type: 'bool' },
  ];
  return (
    <DiagramFrame
      eyebrow="Modèle mental"
      title="Une variable est une étiquette qui pointe vers une valeur en mémoire"
      caption="Python déduit automatiquement le type à partir de la valeur assignée (=)."
    >
      <div className="flex flex-col gap-2.5">
        {vars.map((v) => (
          <div
            key={v.name}
            className="flex flex-wrap items-center gap-3 rounded-xl border border-fd-border bg-fd-card/90 px-4 py-2.5 font-mono text-xs sm:text-sm"
          >
            <span className="min-w-[96px] rounded-md border border-fd-primary/30 bg-fd-primary/10 px-2.5 py-1 font-semibold text-fd-primary">
              {v.name}
            </span>
            <ArrowRight className="size-4 shrink-0 text-fd-muted-foreground" aria-hidden />
            <span className="rounded-md border border-fd-border bg-fd-muted/60 px-3 py-1 font-medium text-fd-foreground">
              {v.value}
            </span>
            <span className="ml-auto rounded-full border border-fd-border px-2.5 py-0.5 text-[11px] text-fd-muted-foreground">
              type: {v.type}
            </span>
          </div>
        ))}
      </div>
    </DiagramFrame>
  );
}

function DataTypesDiagram() {
  const types = [
    {
      name: 'int / float',
      label: 'Nombres',
      example: '42, 3.14, -7',
      use: 'Calculs, prix, scores, compteurs',
      icon: Hash,
    },
    {
      name: 'str',
      label: 'Chaînes (texte)',
      example: '"Bonjour", f"Salut {nom}"',
      use: 'Prompts IA, messages, noms',
      icon: Type,
    },
    {
      name: 'bool',
      label: 'Booléens',
      example: 'True, False',
      use: 'Conditions, filtres, validations',
      icon: ToggleRight,
    },
    {
      name: 'None',
      label: 'Absence de valeur',
      example: 'result = None',
      use: 'Valeur vide ou pas encore définie',
      icon: Box,
    },
  ];
  return (
    <DiagramFrame
      eyebrow="Vue d'ensemble"
      title="Les 4 types de données fondamentaux en Python"
      caption="Toute donnée manipulée par un script ou une API IA repose sur ces briques de base."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {types.map((t) => {
          const Icon = t.icon;
          return (
            <div
              key={t.name}
              className="flex flex-col gap-2 rounded-xl border border-fd-border bg-fd-card/90 p-4"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-lg border border-fd-primary/25 bg-fd-primary/10 text-fd-primary">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div>
                  <p className="font-mono text-xs font-semibold text-fd-primary">{t.name}</p>
                  <p className="text-sm font-semibold text-fd-foreground">{t.label}</p>
                </div>
              </div>
              <code className="rounded-md bg-fd-muted/70 px-2.5 py-1 font-mono text-xs text-fd-foreground">
                {t.example}
              </code>
              <p className="text-xs text-fd-muted-foreground">{t.use}</p>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

function ControlFlowDiagram() {
  return (
    <DiagramFrame
      eyebrow="Logique d'exécution"
      title="Prendre des décisions (if/else) et répéter des actions (for/while)"
      caption="Le flux de contrôle permet à ton programme de s'adapter dynamiquement aux données."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-2.5 rounded-xl border border-fd-border bg-fd-card/90 p-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-fd-primary">
            Branchement conditionnel
          </p>
          <div className="rounded-lg border border-fd-primary/35 bg-fd-primary/10 px-3 py-2 text-center font-mono text-xs font-semibold text-fd-foreground">
            if score &gt;= 80:
          </div>
          <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
            <div className="rounded-lg border border-fd-primary/35 bg-fd-primary/10 p-2.5">
              <p className="font-semibold text-fd-primary">True (Oui)</p>
              <p className="mt-1 text-[11px] text-fd-muted-foreground">→ Validé</p>
            </div>
            <div className="rounded-lg border border-fd-border bg-fd-muted/60 p-2.5">
              <p className="font-semibold text-fd-foreground">False (else)</p>
              <p className="mt-1 text-[11px] text-fd-muted-foreground">→ À revoir</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 rounded-xl border border-fd-border bg-fd-card/90 p-4">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-fd-primary">
            Boucle itérative
          </p>
          <div className="flex items-center justify-center gap-2 rounded-lg border border-fd-primary/35 bg-fd-primary/10 px-3 py-2 font-mono text-xs font-semibold text-fd-foreground">
            <Repeat className="size-3.5 text-fd-primary" aria-hidden />
            for item in items:
          </div>
          <div className="flex items-center justify-between gap-1.5 font-mono text-[11px]">
            {['item 1', 'item 2', 'item 3'].map((it, idx) => (
              <div key={it} className="flex flex-1 items-center gap-1.5">
                <span className="w-full rounded-md border border-fd-border bg-fd-muted/60 py-2 text-center text-fd-foreground">
                  {it}
                </span>
                {idx < 2 && <ArrowRight className="size-3 shrink-0 text-fd-muted-foreground" />}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-fd-muted-foreground">
            Exécute le même bloc sur chaque élément
          </p>
        </div>
      </div>
    </DiagramFrame>
  );
}

function DataStructuresDiagram() {
  const structures = [
    {
      name: 'list',
      syntax: '["GPT", "Claude", "Gemini"]',
      traits: 'Ordonnée · Modifiable · Doublons OK',
      use: 'Collection d’éléments à parcourir',
      icon: List,
    },
    {
      name: 'dict',
      syntax: '{"nom": "Ada", "role": "IA"}',
      traits: 'Clé → Valeur · Accès instantané',
      use: 'Objets structurés & réponses JSON',
      icon: Braces,
    },
    {
      name: 'tuple',
      syntax: '(48.8566, 2.3522)',
      traits: 'Ordonné · Immuable (fixe)',
      use: 'Coordonnées, réglages constants',
      icon: Brackets,
    },
    {
      name: 'set',
      syntax: '{"python", "ia", "api"}',
      traits: 'Sans doublon · Rapide pour tester',
      use: 'Dédupliquer et comparer des ensembles',
      icon: Database,
    },
  ];
  return (
    <DiagramFrame
      eyebrow="Comparatif visuel"
      title="Choisir la bonne structure de données Python"
      caption="Dans les projets IA, list et dict représentent plus de 90 % des données échangées (notamment JSON)."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {structures.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.name}
              className="flex flex-col gap-2 rounded-xl border border-fd-border bg-fd-card/90 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 font-mono text-sm font-semibold text-fd-primary">
                  <Icon className="size-4" aria-hidden />
                  {s.name}
                </span>
                <span className="text-[11px] text-fd-muted-foreground">{s.traits}</span>
              </div>
              <code className="rounded-md bg-fd-muted/70 px-2.5 py-1.5 font-mono text-xs text-fd-foreground">
                {s.syntax}
              </code>
              <p className="text-xs text-fd-muted-foreground">{s.use}</p>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

function FunctionsDiagram() {
  return (
    <DiagramFrame
      eyebrow="Anatomie d'une fonction"
      title="Entrées (paramètres) → Traitement réutilisable → Sortie (return)"
      caption="Une bonne fonction fait une seule chose clairement et retourne un résultat exploitable."
    >
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <div className="flex-1 rounded-xl border border-fd-border bg-fd-card/90 p-4 text-center">
          <p className="font-mono text-[10px] uppercase tracking-wider text-fd-muted-foreground">
            1. Paramètres
          </p>
          <p className="mt-1.5 font-mono text-xs font-semibold text-fd-foreground">
            price=100, tax=0.2
          </p>
        </div>
        <ArrowRight className="mx-auto size-4 shrink-0 rotate-90 text-fd-primary sm:rotate-0" />
        <div className="flex-[1.3] rounded-xl border border-fd-primary/40 bg-fd-primary/10 p-4 text-center">
          <p className="font-mono text-[10px] uppercase tracking-wider text-fd-primary">
            2. Fonction
          </p>
          <p className="mt-1.5 font-mono text-xs font-semibold text-fd-foreground">
            def calc_total(price, tax):
          </p>
          <p className="mt-1 font-mono text-[11px] text-fd-muted-foreground">
            return price * (1 + tax)
          </p>
        </div>
        <ArrowRight className="mx-auto size-4 shrink-0 rotate-90 text-fd-primary sm:rotate-0" />
        <div className="flex-1 rounded-xl border border-fd-primary/35 bg-fd-primary/10 p-4 text-center">
          <p className="font-mono text-[10px] uppercase tracking-wider text-fd-primary">
            3. Valeur retournée
          </p>
          <p className="mt-1.5 font-mono text-xs font-semibold text-fd-foreground">120.0</p>
        </div>
      </div>
    </DiagramFrame>
  );
}

function ApiFlowDiagram() {
  return (
    <DiagramFrame
      eyebrow="Architecture réseau"
      title="Comment ton script Python communique avec une API externe ou un LLM"
      caption="Presque toutes les APIs modernes (météo, CRM, OpenAI, Anthropic) échangent des données au format JSON."
    >
      <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-fd-border bg-fd-card/90 p-4 text-center">
          <FileCode2 className="size-5 text-fd-primary" aria-hidden />
          <p className="text-sm font-semibold text-fd-foreground">Script Python</p>
          <p className="font-mono text-[11px] text-fd-muted-foreground">requests / httpx</p>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="rounded-full border border-fd-primary/30 bg-fd-primary/10 px-2.5 py-0.5 font-mono text-[10px] text-fd-primary">
            HTTP GET / POST →
          </span>
          <span className="rounded-full border border-fd-border bg-fd-muted/60 px-2.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
            ← 200 OK + JSON
          </span>
        </div>
        <div className="flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-fd-primary/40 bg-fd-primary/10 p-4 text-center">
          <Cloud className="size-5 text-fd-primary" aria-hidden />
          <p className="text-sm font-semibold text-fd-foreground">Serveur / API IA</p>
          <p className="font-mono text-[11px] text-fd-muted-foreground">Endpoint + Clé API</p>
        </div>
        <ArrowRight className="mx-auto size-4 shrink-0 rotate-90 text-fd-muted-foreground sm:rotate-0" />
        <div className="flex flex-1 flex-col items-center gap-1.5 rounded-xl border border-fd-border bg-fd-card/90 p-4 text-center">
          <Braces className="size-5 text-fd-primary" aria-hidden />
          <p className="text-sm font-semibold text-fd-foreground">dict Python</p>
          <p className="font-mono text-[11px] text-fd-muted-foreground">response.json()</p>
        </div>
      </div>
    </DiagramFrame>
  );
}

function VenvDiagram() {
  return (
    <DiagramFrame
      eyebrow="Isolation des projets"
      title="Pourquoi chaque projet Python doit avoir son propre environnement virtuel"
      caption="Un .venv dédié empêche les conflits de versions entre tes différents projets IA."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-fd-primary/35 bg-fd-card/90 p-4">
          <div className="flex items-center gap-2">
            <HardDrive className="size-4 text-fd-primary" aria-hidden />
            <p className="font-mono text-xs font-semibold text-fd-foreground">
              projet-chatbot / .venv
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span className="rounded-md bg-fd-primary/10 px-2 py-1 text-fd-primary">
              openai==1.58
            </span>
            <span className="rounded-md bg-fd-muted px-2 py-1 text-fd-foreground">
              fastapi==0.115
            </span>
            <span className="rounded-md bg-fd-muted px-2 py-1 text-fd-foreground">
              python 3.12
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-fd-border bg-fd-card/90 p-4">
          <div className="flex items-center gap-2">
            <HardDrive className="size-4 text-fd-muted-foreground" aria-hidden />
            <p className="font-mono text-xs font-semibold text-fd-foreground">
              projet-data / .venv
            </p>
          </div>
          <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px]">
            <span className="rounded-md bg-fd-muted px-2 py-1 text-fd-foreground">
              pandas==2.2
            </span>
            <span className="rounded-md bg-fd-muted px-2 py-1 text-fd-foreground">
              requests==2.32
            </span>
            <span className="rounded-md bg-fd-muted px-2 py-1 text-fd-foreground">
              python 3.13
            </span>
          </div>
        </div>
      </div>
    </DiagramFrame>
  );
}

function GitWorkflowDiagram() {
  const stages = [
    { label: 'Code local', cmd: 'fichiers .py', icon: FileCode2 },
    { label: 'Zone de transit', cmd: 'git add', icon: Play },
    { label: 'Historique local', cmd: 'git commit', icon: GitCommitHorizontal },
    { label: 'Dépôt distant', cmd: 'git push', icon: FolderGit2 },
  ];
  return (
    <DiagramFrame
      eyebrow="Flux Git quotidien"
      title="Les 3 commandes qui sécurisent ton travail sur GitHub"
      caption="Commite souvent par petites étapes claires : tu pourras toujours revenir en arrière."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stages.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="flex flex-col items-center gap-2 rounded-xl border border-fd-border bg-fd-card/90 p-3.5 text-center"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-fd-primary/25 bg-fd-primary/10 text-fd-primary">
                <Icon className="size-4" aria-hidden />
              </span>
              <p className="text-xs font-semibold text-fd-foreground">{s.label}</p>
              <code className="rounded-md bg-fd-muted px-2 py-0.5 font-mono text-[11px] text-fd-primary">
                {s.cmd}
              </code>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

function AiAgentDiagram() {
  const nodes = [
    { title: 'Prompt', sub: 'Demande utilisateur', icon: Sparkles },
    { title: 'Modèle LLM', sub: 'Raisonnement', icon: Cpu },
    { title: 'Outils Python', sub: 'APIs, fichiers, BDD', icon: Server },
    { title: 'Réponse fiable', sub: 'Sortie structurée', icon: CheckCircle2 },
  ];
  return (
    <DiagramFrame
      eyebrow="Architecture cible"
      title="Comment tout ce que tu viens d'apprendre alimente un agent IA"
      caption="Fonctions, dictionnaires, APIs, variables .env et gestion d'erreurs forment le socle de tout agent IA."
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {nodes.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.title}
              className="flex flex-col items-center gap-2 rounded-xl border border-fd-border bg-fd-card/90 p-3.5 text-center"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-fd-primary/30 bg-fd-primary/10 text-fd-primary">
                <Icon className="size-4" aria-hidden />
              </span>
              <p className="text-xs font-semibold text-fd-foreground">{n.title}</p>
              <p className="text-[11px] text-fd-muted-foreground">{n.sub}</p>
            </div>
          );
        })}
      </div>
    </DiagramFrame>
  );
}

const diagramMap: Record<DiagramName, () => ReactNode> = {
  roadmap: RoadmapDiagram,
  variables: VariablesDiagram,
  'data-types': DataTypesDiagram,
  'control-flow': ControlFlowDiagram,
  'data-structures': DataStructuresDiagram,
  functions: FunctionsDiagram,
  'api-flow': ApiFlowDiagram,
  venv: VenvDiagram,
  'git-workflow': GitWorkflowDiagram,
  'ai-agent': AiAgentDiagram,
};

export function CourseDiagram({ name }: { name: DiagramName }) {
  const Component = diagramMap[name];
  if (!Component) return null;
  return <Component />;
}

export function HeroBanner() {
  return (
    <div className="not-prose mb-8 overflow-hidden rounded-2xl border border-fd-border">
      <img
        src="/images/hero-light.svg"
        alt="Python pour l'IA — Vector Dynamics"
        className="block w-full dark:hidden"
      />
      <img
        src="/images/hero-dark.svg"
        alt="Python pour l'IA — Vector Dynamics"
        className="hidden w-full dark:block"
      />
    </div>
  );
}

export const unusedIconsKeep = { Globe, Lock, Rocket };
