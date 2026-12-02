import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { DocsLayout } from 'fumadocs-ui/layouts/notebook';
import { buildCoursePageTree } from '@/lib/navigation';
import './global.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://python.vectordynamics.fr'),
  title: {
    default: "Python pour l'IA — Vector Dynamics",
    template: "%s | Python pour l'IA",
  },
  description:
    "Cours complet Python pour débutants orienté IA, en français : des premières lignes de code jusqu'aux APIs, outils modernes (uv, Ruff, Git) et agents IA.",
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
            nav={{
              mode: 'top',
              title: (
                <span className="inline-flex items-center gap-2.5">
                  <img
                    src="/images/logo.svg"
                    alt="Vector Dynamics"
                    width={26}
                    height={26}
                    className="rounded-md"
                  />
                  <span className="font-semibold tracking-tight">
                    Python pour l&apos;IA
                  </span>
                </span>
              ),
            }}
            links={[
              {
                text: 'YouTube',
                url: 'https://www.youtube.com/@thiernokoyagbali',
                external: true,
              },
              {
                text: 'Ressources',
                url: 'https://learn.vectordynamics.fr',
                external: true,
              },
              {
                text: 'Incubateur',
                url: 'https://incubateur.vectordynamics.fr',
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
