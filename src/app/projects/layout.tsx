import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects | Thufail Ahamed',
  description:
    'Explore projects by Thufail Ahamed — AI/ML systems, full-stack web apps, freelance work, and research.',
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
