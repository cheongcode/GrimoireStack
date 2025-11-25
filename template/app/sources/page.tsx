'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

interface Source {
  id: string
  type: string
  schema: Array<{ name: string; type: string; description?: string }>
}

export default function SourcesPage() {
  const [sources, setSources] = useState<Source[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/legacy')
      .then((res) => res.json())
      .then((data) => {
        setSources(data.sources || [])
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div style={{ padding: '2rem' }}>Loading sources...</div>
  }

  if (error) {
    return <div style={{ padding: '2rem', color: 'red' }}>Error: {error}</div>
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Legacy Sources</h1>
      <p style={{ marginBottom: '2rem', color: '#666' }}>
        Discovered legacy data sources available for resurrection
      </p>

      {sources.length === 0 ? (
        <p>No legacy sources found. Add config files to template/configs/legacy-sources/</p>
      ) : (
        <div style={{ display: 'grid', gap: '1rem' }}>
          {sources.map((source) => (
            <Link
              key={source.id}
              href={`/sources/${source.id}`}
              style={{
                display: 'block',
                padding: '1.5rem',
                border: '1px solid #ddd',
                borderRadius: '8px',
                textDecoration: 'none',
                color: 'inherit',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#666'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#ddd'
              }}
            >
              <h2 style={{ marginBottom: '0.5rem' }}>{source.id}</h2>
              <p style={{ color: '#666', marginBottom: '1rem' }}>Type: {source.type}</p>
              <div style={{ fontSize: '0.9rem', color: '#888' }}>
                Fields: {source.schema.map((f) => f.name).join(', ')}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
