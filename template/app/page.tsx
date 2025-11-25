import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ padding: '2rem' }}>
      <h1>GrimoireStack</h1>
      <p style={{ marginBottom: '2rem' }}>Legacy system resurrection framework</p>
      
      <Link 
        href="/sources"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.5rem',
          background: '#0070f3',
          color: 'white',
          borderRadius: '6px',
          textDecoration: 'none',
        }}
      >
        View Legacy Sources
      </Link>
    </main>
  )
}
