import React from 'react'

interface Column {
  key: string
  label: string
}

interface TableProps {
  columns: Column[]
  data: Record<string, any>[]
}

export function Table({ columns, data }: TableProps) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
        }}
      >
        <thead>
          <tr style={{ borderBottom: '2px solid #ddd' }}>
            {columns.map((col) => (
              <th
                key={col.key}
                style={{
                  padding: '0.75rem',
                  textAlign: 'left',
                  fontWeight: 'bold',
                }}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
              {columns.map((col) => (
                <td key={col.key} style={{ padding: '0.75rem' }}>
                  {row[col.key] !== null && row[col.key] !== undefined
                    ? String(row[col.key])
                    : '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
