'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'

interface Record {
  [key: string]: string | number | boolean | null
}

interface Summary {
  id: string
  type: string
  totalRecords: number
  fields: Array<{ name: string; type: string; description?: string }>
  fieldStats: Record<string, { nonNull: number; nullCount: number }>
}

export default function SourceDetailPage() {
  const params = useParams()
  const id = params.id as string

  const [records, setRecords] = useState<Record[]>([])
  const [summary, setSummary] = useState<Summary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  useEffect(() => {
    Promise.all([
      fetch(`/api/legacy/${id}?page=${page}&limit=20`).then((res) => res.json()),
      fetch(`/api/legacy/${id}/summary`).then((res) => res.json()),
    ])
      .then(([dataRes, summaryRes]) => {
        if (dataRes.error) throw new Error(dataRes.error)
        if (summaryRes.error) throw new Error(summaryRes.error)

        setRecords(dataRes.data || [])
        setTotalPages(dataRes.pagination?.totalPages || 1)
        setSummary(summaryRes)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [id, page])

  if (loading) {
    return <div style={{ padding: '2rem' }}>Loading...</div>
  }

  if (error) {
    return (
      <div style={{ padding: '2rem' }}>
        <p style={{ color: 'red' }}>Error: {error}</p>
        <Link href="/sources" style={{ color: '#0070f3' }}>
          ← Back to sources
        </Link>
      </div>
    )
  }

  const fields = summary?.fields || []

  return (
    <div style={{ padding: '2rem' }}>
      <Link href="/sources" style={{ color: '#0070f3', marginBottom: '1rem', display: 'block' }}>
        ← Back to sources
      </Link>

      <h1>{id}</h1>

      {summary && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>Type</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{summary.type}</div>
          </div>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>Total Records</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{summary.totalRecords}</div>
          </div>
          <div style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.9rem', color: '#666' }}>Fields</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{fields.length}</div>
          </div>
        </div>
      )}

      <h2>Records</h2>

      {records.length === 0 ? (
        <p>No records found</p>
      ) : (
        <>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                marginBottom: '1rem',
              }}
            >
              <thead>
                <tr style={{ borderBottom: '2px solid #ddd' }}>
                  {fields.map((field) => (
                    <th
                      key={field.name}
                      style={{
                        padding: '0.75rem',
                        textAlign: 'left',
                        fontWeight: 'bold',
                      }}
                    >
                      {field.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {records.map((record, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                    {fields.map((field) => (
                      <td key={field.name} style={{ padding: '0.75rem' }}>
                        {record[field.name] !== null && record[field.name] !== undefined
                          ? String(record[field.name])
                          : '-'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                background: page === 1 ? '#f5f5f5' : 'white',
                cursor: page === 1 ? 'not-allowed' : 'pointer',
              }}
            >
              Previous
            </button>
            <span>
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              style={{
                padding: '0.5rem 1rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                background: page === totalPages ? '#f5f5f5' : 'white',
                cursor: page === totalPages ? 'not-allowed' : 'pointer',
              }}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  )
}
