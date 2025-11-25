import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '👻 Haunted Mainframe Monitor',
  description: 'Monitoring legacy mainframe systems from beyond the grave',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <header
            style={{
              padding: '1rem 2rem',
              borderBottom: '1px solid #00ff00',
              background: '#000',
              boxShadow: '0 0 20px rgba(0, 255, 0, 0.3)',
            }}
          >
            <h1 style={{ fontSize: '1.5rem', margin: 0 }}>
              👻 HAUNTED MAINFRAME MONITOR
            </h1>
            <p style={{ fontSize: '0.9rem', opacity: 0.7, margin: '0.25rem 0 0 0' }}>
              System Status: POSSESSED
            </p>
          </header>
          <main style={{ flex: 1, padding: '2rem' }}>{children}</main>
          <footer
            style={{
              padding: '1rem 2rem',
              borderTop: '1px solid #00ff00',
              background: '#000',
              textAlign: 'center',
              fontSize: '0.9rem',
              opacity: 0.7,
            }}
          >
            ⚠️ WARNING: This system is haunted. Proceed with caution. ⚠️
          </footer>
        </div>
      </body>
    </html>
  )
}
