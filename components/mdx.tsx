import type { ReactElement, ReactNode } from 'react';
import { Children, isValidElement } from 'react';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import {
  AppWindow,
  ArrowRight,
  ArrowUp,
  Bot,
  Box,
  BookOpen,
  CircleCheck,
  CircleHelp,
  Clock,
  Code2,
  Cpu,
  Database,
  Download,
  FileCode,
  FileCode2,
  FlaskConical,
  Flag,
  FolderGit2,
  FolderOpen,
  GitBranch,
  GraduationCap,
  Hand,
  HandHeart,
  House,
  KeyRound,
  Layers,
  Lightbulb,
  ListOrdered,
  Lock,
  Map,
  Play,
  Puzzle,
  Rocket,
  Scale,
  Search,
  Settings,
  SlidersHorizontal,
  Sparkles,
  SquareTerminal,
  Terminal,
  UserCheck,
  Wrench,
} from 'lucide-react';
import { Accordion as AccordionItem, Accordions } from 'fumadocs-ui/components/accordion';
import { Callout } from 'fumadocs-ui/components/callout';
import { Card as FumadocsCard, Cards } from 'fumadocs-ui/components/card';
import { Step as FumadocsStep, Steps as FumadocsSteps } from 'fumadocs-ui/components/steps';
import { Tab as TabItem, Tabs as FumadocsTabs } from 'fumadocs-ui/components/tabs';
import { CourseDiagram, HeroBanner } from '@/components/course-diagrams';
import { PythonIcon } from '@/components/python-icon';

const icons: Record<string, ReactNode> = {
  python: <PythonIcon className="size-4" />,
  robot: <Bot />,
  cog: <Settings />,
  flag: <Flag />,
  map: <Map />,
  house: <House />,
  'user-check': <UserCheck />,
  'hand-wave': <Hand />,
  'circle-question': <CircleHelp />,
  'magnifying-glass': <Search />,
  'circle-arrow-right': <ArrowRight />,
  'file-code': <FileCode />,
  'puzzle-piece': <Puzzle />,
  'scale-balanced': <Scale />,
  rocket: <Rocket />,
  download: <Download />,
  terminal: <SquareTerminal />,
  'chart-line': <Terminal />,
  'folder-open': <FolderOpen />,
  'book-open': <BookOpen />,
  lightbulb: <Lightbulb />,
  key: <KeyRound />,
  'circle-check': <CircleCheck />,
  sliders: <SlidersHorizontal />,
  box: <Box />,
  windows: <AppWindow />,
  lock: <Lock />,
  linux: <Terminal />,
  github: <FolderGit2 />,
  apple: <SquareTerminal />,
  'arrow-up': <ArrowUp />,
  clock: <Clock />,
  flask: <FlaskConical />,
  'list-ol': <ListOrdered />,
  'user-graduate': <GraduationCap />,
  'hands-holding-circle': <HandHeart />,
  code: <Code2 />,
  database: <Database />,
  cpu: <Cpu />,
  'git-branch': <GitBranch />,
  sparkles: <Sparkles />,
  layers: <Layers />,
  wrench: <Wrench />,
  play: <Play />,
};

/** <CardGroup cols={n}> Mintlify -> grille de cartes responsive (1, 2 ou 3 colonnes) */
export function CardGroup({
  cols = 2,
  children,
}: {
  cols?: number;
  children?: ReactNode;
}) {
  const colClass =
    cols === 3
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
      : cols === 1
        ? 'grid-cols-1'
        : 'grid-cols-1 sm:grid-cols-2';
  return <Cards className={colClass}>{children}</Cards>;
}

/** <Card title href icon> Mintlify : icône textuelle -> composant lucide */
export function Card({
  title,
  href,
  icon,
  children,
}: {
  title: string;
  href?: string;
  icon?: string;
  children?: ReactNode;
}) {
  const Icon = icon ? icons[icon] : undefined;
  return (
    <FumadocsCard title={title} href={href} icon={Icon}>
      {children}
    </FumadocsCard>
  );
}

export function Tip({ children }: { children?: ReactNode }) {
  return (
    <Callout type="success" title="Astuce">
      {children}
    </Callout>
  );
}

export function Warning({ children }: { children?: ReactNode }) {
  return (
    <Callout type="warn" title="Attention">
      {children}
    </Callout>
  );
}

export function Info({ children }: { children?: ReactNode }) {
  return (
    <Callout type="info" title="Info">
      {children}
    </Callout>
  );
}

export function Note({ children }: { children?: ReactNode }) {
  return (
    <Callout type="info" title="Note">
      {children}
    </Callout>
  );
}

export function Check({ children }: { children?: ReactNode }) {
  return <Callout type="success">{children}</Callout>;
}

/** <Steps><Step title="..."> Mintlify -> étapes numérotées Fumadocs */
export function Steps({ children }: { children?: ReactNode }) {
  return <FumadocsSteps>{children}</FumadocsSteps>;
}

export function Step({ title, children }: { title?: string; children?: ReactNode }) {
  return (
    <FumadocsStep>
      {title && <h3>{title}</h3>}
      {children}
    </FumadocsStep>
  );
}

/** <Tabs><Tab title> Mintlify : dérive les déclencheurs des titres enfants */
function isTabChild(child: ReactNode): child is ReactElement<{ title: string }> {
  if (!isValidElement(child) || typeof child.props !== 'object' || child.props === null) {
    return false;
  }
  if (!('title' in child.props)) return false;
  return typeof child.props.title === 'string';
}

export function Tabs({ children, ...props }: { children?: ReactNode }) {
  const items = Children.toArray(children)
    .filter(isTabChild)
    .map((c) => c.props.title);
  return (
    <FumadocsTabs items={items} {...props}>
      {children}
    </FumadocsTabs>
  );
}

export function Tab({ title, children }: { title: string; children?: ReactNode }) {
  return <TabItem value={title}>{children}</TabItem>;
}

/** <Accordion title> Mintlify : un bloc pliable autonome */
export function Accordion({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Accordions type="single" collapsible>
      <AccordionItem title={title}>{children}</AccordionItem>
    </Accordions>
  );
}

const shims = {
  CardGroup,
  Card,
  Tip,
  Warning,
  Info,
  Note,
  Check,
  Steps,
  Step,
  Tab,
  Accordion,
  Tabs,
  CourseDiagram,
  HeroBanner,
};

export const getMDXComponents = (components?: Record<string, unknown>) => ({
  ...defaultMdxComponents,
  ...shims,
  ...components,
});
