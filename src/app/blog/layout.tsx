import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog | Thufail Ahamed',
  description: 'Thoughts on AI, deep learning, and building intelligent systems.',
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
