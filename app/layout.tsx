import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { BookOpen, CirclePlay, Rocket, Users } from 'lucide-react';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { buildCoursePageTree } from '@/lib/navigation';
import { PythonIcon } from '@/components/python-icon';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://python.vectordynamics.fr'),
  title: {
    default: "Python pour l'IA — Vector Dynamics",
    template: "%s | Vector Dynamics · Python pour l'IA",
  },
  description:
    "Manuel officiel Python pour l'IA par Vector Dynamics (Thierno Koyagbali) : apprends Python en français de zéro jusqu'aux APIs, outils modernes (uv, Ruff, Git) et agents IA.",
};

const inter = Inter({ subsets: ['latin'] });

const courseTree = buildCoursePageTree();

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <RootProvider theme={{ defaultTheme: 'dark' }}>
          <DocsLayout
            tree={courseTree}
            tabMode="navbar"
            tabs={{
              transform(option, node) {
                return {
                  ...option,
                  title: (
                    <span className="inline-flex items-center gap-1.5">
                      {node.icon}
                      <span>{option.title}</span>
                    </span>
                  ),
                };
              },
            }}
            nav={{
              mode: 'top',
              title: (
                <span className="inline-flex items-center gap-2.5">
                  <img
                    src="/images/vd-logo.png"
                    alt="Vector Dynamics"
                    className="h-6 w-auto dark:brightness-0 dark:invert"
                  />
                  <span className="h-4 w-px bg-fd-border" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-muted/70 px-2.5 py-0.5 text-xs font-semibold text-fd-foreground">
                    <PythonIcon className="size-4 shrink-0" />
                    <span>Python pour l&apos;IA</span>
                  </span>
                </span>
              ),
            }}
            links={[
              {
                text: 'YouTube',
                url: 'https://www.youtube.com/@thiernokoyagbali',
                icon: <CirclePlay className="size-4" />,
                external: true,
              },
              {
                text: 'Learn',
                url: 'https://learn.vectordynamics.fr',
                icon: <BookOpen className="size-4" />,
                external: true,
              },
              {
                text: 'Incubateur',
                url: 'https://incubateur.vectordynamics.fr',
                icon: <Rocket className="size-4" />,
                external: true,
              },
              {
                text: 'Skool',
                url: 'https://www.skool.com/vector-dynamics-3542',
                icon: <Users className="size-4" />,
                external: true,
              },
            ]}
          >
            {children}
          </DocsLayout>
        </RootProvider>
      </body>
    </html>
  );
}
