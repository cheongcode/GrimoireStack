import React from 'react'
import Link from 'next/link'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          padding: '1rem 2rem',
          borderBottom: '1px solid #ddd',
          background: '#fafafa',
        }}
      >
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link href="/" style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
            GrimoireStack
          </Link>
          <Link href="/sources" style={{ color: '#666' }}>
            Sources
          </Link>
        </nav>
      </header>
      <main style={{ flex: 1 }}>{children}</main>
      <footer
        style={{
          padding: '1rem 2rem',
          borderTop: '1px solid #ddd',
          background: '#fafafa',
          textAlign: 'center',
          color: '#666',
          fontSize: '0.9rem',
        }}
      >
        GrimoireStack - Legacy System Resurrection Framework
      </footer>
    </div>
  )
}
