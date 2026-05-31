import type { Metadata } from 'next'
import './globals.css'
import AppShell from '@/components/layout/AppShell'

export const metadata: Metadata = {
  title: 'Thufail Ahamed | AI Engineer & Developer',
  description: 'Portfolio of Thufail Ahamed — AI Engineer, Full-Stack Developer, Researcher',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, background: '#08090d', color: '#e4e4e7' }}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  )
}
