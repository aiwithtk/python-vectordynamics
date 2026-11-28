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
  Download,
  FileCode,
  FileCode2,
  FlaskConical,
  Flag,
  FolderGit2,
  FolderOpen,
  GraduationCap,
  Hand,
  HandHeart,
  KeyRound,
  Lightbulb,
  ListOrdered,
  Lock,
  Map,
  Puzzle,
  Rocket,
  Scale,
  Search,
  Settings,
  SlidersHorizontal,
  SquareTerminal,
  Terminal,
} from 'lucide-react';
import { Accordion as AccordionItem, Accordions } from 'fumadocs-ui/components/accordion';
import { Callout } from 'fumadocs-ui/components/callout';
import { Card as FumadocsCard, Cards } from 'fumadocs-ui/components/card';
import { Tab as TabItem, Tabs as FumadocsTabs } from 'fumadocs-ui/components/tabs';

const icons: Record<string, ReactNode> = {
  python: <FileCode2 />,
  robot: <Bot />,
  cog: <Settings />,
  flag: <Flag />,
  map: <Map />,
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
};

/** <CardGroup cols={n}> Mintlify -> grille de cartes fumadocs */
export function CardGroup({ children }: { children?: ReactNode }) {
  return <Cards>{children}</Cards>;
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
  return <Callout type="success">{children}</Callout>;
}

export function Warning({ children }: { children?: ReactNode }) {
  return <Callout type="warn">{children}</Callout>;
}

export function Info({ children }: { children?: ReactNode }) {
  return <Callout type="info">{children}</Callout>;
}

export function Note({ children }: { children?: ReactNode }) {
  return <Callout type="info">{children}</Callout>;
}

export function Check({ children }: { children?: ReactNode }) {
  return <Callout type="success">{children}</Callout>;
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
  Tab,
  Accordion,
  Tabs,
};

export const getMDXComponents = (components?: Record<string, unknown>) => ({
  ...defaultMdxComponents,
  ...shims,
  ...components,
});
