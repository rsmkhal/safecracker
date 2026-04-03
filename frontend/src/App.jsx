import { useState } from 'react'
import './App.css'

function App() {
  const [combination, setCombination] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const isValid = /^\d{10}$/.test(combination)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!isValid) return
    setLoading(true)
    setResult(null)
    setError('')
    try {
      const res = await fetch('/api/crack_safe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ actual_combination: combination }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error ?? 'Something went wrong.')
      } else {
        setResult(data)
      }
    } catch (err) {
      setError('Network error: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <h1>Safe Cracker</h1>
          <p className="subtitle">Enter a 10-digit combination</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="input-group">
            <input
              type="text"
              value={combination}
              onChange={(e) => setCombination(e.target.value.replace(/\D/g, '').slice(0, 10))}
              placeholder="0000000000"
              maxLength={10}
              className={`combo-input ${combination.length > 0 && !isValid ? 'invalid' : ''}`}
              spellCheck={false}
            />
            <span className="char-count">{combination.length}/10</span>
          </div>
          {combination.length > 0 && !isValid && (
            <p className="field-error">Must be exactly 10 digits</p>
          )}

          <button
            type="submit"
            disabled={!isValid || loading}
            className="submit-btn"
          >
            {loading ? <span className="spinner" /> : 'Crack It'}
          </button>
        </form>

        {error && (
          <div className="result-box error-box">
            <strong>Error:</strong> {error}
          </div>
        )}

        {result && (
          <div className="result-box success-box">
            <div className="stat">
              <span className="stat-label">Attempts</span>
              <span className="stat-value">{result.attempts.toLocaleString()}</span>
            </div>
            <div className="divider" />
            <div className="stat">
              <span className="stat-label">Time Taken</span>
              <span className="stat-value">{result.time_taken.toFixed(4)}s</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
