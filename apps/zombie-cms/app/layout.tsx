import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Zombie CMS Revival',
  description: 'Bringing dead content management systems back to life',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body style={{ background: '#1a1a1a', color: '#e0e0e0', fontFamily: 'Georgia, serif' }}>
        {children}
      </body>
    </html>
  )
}
