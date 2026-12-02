import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { BookOpen, CirclePlay, Mail, Rocket, Users } from 'lucide-react';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
} from 'fumadocs-ui/page';
import { source } from '@/lib/source';
import { getSectionEyebrow } from '@/lib/navigation';
import { getMDXComponents } from '@/mdx-components';
import { PythonIcon } from '@/components/python-icon';

export default async function Page({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const page = source.getPage(slug ?? []);
  if (!page) notFound();

  const MDX = page.data.body;
  const eyebrow = getSectionEyebrow(page.url);

  return (
    <DocsPage toc={page.data.toc}>
      {eyebrow && (
        <div className="mb-1.5 flex items-center gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-fd-primary">
            {eyebrow}
          </span>
          <span className="text-fd-border">·</span>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-fd-muted-foreground">
            <PythonIcon className="size-3" />
            Vector Dynamics
          </span>
        </div>
      )}
      <DocsTitle>{page.data.title}</DocsTitle>
      {page.data.description && (
        <DocsDescription className="mb-6">{page.data.description}</DocsDescription>
      )}
      <DocsBody>
        <MDX components={getMDXComponents()} />
      </DocsBody>
      <footer className="not-prose mt-12 rounded-2xl border border-fd-border bg-fd-card p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/images/vd-logo.png"
              alt="Vector Dynamics"
              className="h-6 w-auto dark:brightness-0 dark:invert"
            />
            <span className="h-4 w-px bg-fd-border" aria-hidden="true" />
            <p className="text-xs text-fd-muted-foreground">
              Manuel gratuit par <strong className="font-medium text-fd-foreground">Thierno Koyagbali</strong>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-fd-muted-foreground">
            <a
              href="https://learn.vectordynamics.fr"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
            >
              <BookOpen className="size-3.5 text-fd-primary" />
              Learn
            </a>
            <a
              href="https://incubateur.vectordynamics.fr"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
            >
              <Rocket className="size-3.5 text-fd-primary" />
              Incubateur
            </a>
            <a
              href="https://www.skool.com/vector-dynamics-3542"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
            >
              <Users className="size-3.5 text-fd-primary" />
              Skool
            </a>
            <a
              href="https://www.youtube.com/@thiernokoyagbali"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
            >
              <CirclePlay className="size-3.5 text-fd-primary" />
              YouTube
            </a>
            <a
              href="mailto:support@vectordynamics.fr"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-fd-foreground"
            >
              <Mail className="size-3.5 text-fd-primary" />
              Contact
            </a>
          </div>
        </div>
      </footer>
    </DocsPage>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = source.getPage(slug ?? []);
  if (!page) return {};
  return {
    title: page.data.title,
    description: page.data.description,
  };
}

export function generateStaticParams() {
  return source.generateParams();
}
