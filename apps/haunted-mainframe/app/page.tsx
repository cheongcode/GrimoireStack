'use client'

import { useEffect, useState } from 'react'

interface Job {
  job_id: string
  timestamp: string
  status: string
  duration_ms: number
  user: string
}

interface ErrorRecord {
  timestamp: string
  error_code: string
  severity: string
  message: string
  job_id: string
}

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [errors, setErrors] = useState<ErrorRecord[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    Promise.all([
      fetch('/api/legacy/mainframe-jobs?limit=100').then((res) => res.json()),
      fetch('/api/legacy/mainframe-errors?limit=100').then((res) => res.json()),
    ])
      .then(([jobsRes, errorsRes]) => {
        if (jobsRes.error) throw new Error(jobsRes.error)
        if (errorsRes.error) throw new Error(errorsRes.error)

        setJobs(jobsRes.data || [])
        setErrors(errorsRes.data || [])
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <div className="loading">⏳ Summoning data from the netherworld...</div>
  }

  if (error) {
    return <div className="error-message">💀 Error: {error}</div>
  }

  const totalJobs = jobs.length
  const failedJobs = jobs.filter((j) => j.status === 'FAILED').length
  const runningJobs = jobs.filter((j) => j.status === 'RUNNING').length
  const criticalErrors = errors.filter((e) => e.severity === 'CRITICAL').length

  // Group errors by hour to find spikes
  const errorsByHour: Record<string, number> = {}
  errors.forEach((err) => {
    const hour = new Date(err.timestamp).toISOString().slice(0, 13)
    errorsByHour[hour] = (errorsByHour[hour] || 0) + 1
  })

  const errorSpikes = Object.entries(errorsByHour).filter(([_, count]) => count >= 3)

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem' }}>
        📊 SYSTEM DASHBOARD
      </h2>

      {/* Metrics */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem',
        }}
      >
        <div className="metric-card">
          <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Total Jobs</div>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginTop: '0.5rem' }}>
            {totalJobs}
          </div>
        </div>
        <div className="metric-card">
          <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Failed Jobs</div>
          <div
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              marginTop: '0.5rem',
              color: failedJobs > 0 ? '#ff0000' : '#00ff00',
            }}
          >
            {failedJobs}
          </div>
        </div>
        <div className="metric-card">
          <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Running Jobs</div>
          <div
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              marginTop: '0.5rem',
              color: '#ffff00',
            }}
          >
            {runningJobs}
          </div>
        </div>
        <div className="metric-card">
          <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>Critical Errors</div>
          <div
            style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              marginTop: '0.5rem',
              color: criticalErrors > 0 ? '#ff0000' : '#00ff00',
            }}
          >
            {criticalErrors}
          </div>
        </div>
      </div>

      {/* Error Spikes */}
      {errorSpikes.length > 0 && (
        <div style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>
            ⚠️ ERROR SPIKES DETECTED
          </h3>
          <div
            style={{
              background: '#1a0000',
              border: '1px solid #ff0000',
              borderRadius: '8px',
              padding: '1rem',
            }}
          >
            {errorSpikes.map(([hour, count]) => (
              <div
                key={hour}
                style={{
                  marginBottom: '0.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{new Date(hour).toLocaleString()}</span>
                <span className="severity-critical">{count} errors</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent Jobs */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>
          💼 RECENT MAINFRAME JOBS
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Job ID</th>
                <th>Timestamp</th>
                <th>Status</th>
                <th>Duration (ms)</th>
                <th>User</th>
              </tr>
            </thead>
            <tbody>
              {jobs.slice(0, 15).map((job) => (
                <tr key={job.job_id}>
                  <td>{job.job_id}</td>
                  <td>{new Date(job.timestamp).toLocaleString()}</td>
                  <td>
                    <span className={`status-${job.status.toLowerCase()}`}>
                      {job.status}
                    </span>
                  </td>
                  <td>{job.duration_ms}</td>
                  <td>{job.user}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Errors */}
      <div>
        <h3 style={{ marginBottom: '1rem', fontSize: '1.4rem' }}>
          🔥 RECENT SYSTEM ERRORS
        </h3>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>Error Code</th>
                <th>Severity</th>
                <th>Message</th>
                <th>Job ID</th>
              </tr>
            </thead>
            <tbody>
              {errors.slice(0, 10).map((err, idx) => (
                <tr key={idx}>
                  <td>{new Date(err.timestamp).toLocaleString()}</td>
                  <td>{err.error_code}</td>
                  <td>
                    <span className={`severity-${err.severity.toLowerCase()}`}>
                      {err.severity}
                    </span>
                  </td>
                  <td>{err.message}</td>
                  <td>{err.job_id}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
