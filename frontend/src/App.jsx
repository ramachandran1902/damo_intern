
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [health, setHealth] = useState(null)
  const [status, setStatus] = useState('Checking...')
  const [testResult, setTestResult] = useState(null)
  const [testError, setTestError] = useState(null)

  const runTestEndpoint = async () => {
    try {
      setTestError(null)
      const response = await fetch('/test')

      if (!response.ok) {
        throw new Error('Test API error')
      }

      const data = await response.json()
      setTestResult(data)
    } catch (error) {
      setTestResult(null)
      setTestError('Failed to reach /test endpoint')
    }
  }

  useEffect(() => {
    const checkHealth = async () => {
      try {
        const response = await fetch('/health')

        if (!response.ok) {
          throw new Error('API error')
        }

        const data = await response.json()

        setHealth(data)
        setStatus('Connected')
      } catch (error) {
        setHealth(null)
        setStatus('Disconnected')
      }
    }

    checkHealth()
    runTestEndpoint()

    const interval = setInterval(checkHealth, 5000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="dashboard">
      <h1>Cybersecurity Dashboard</h1>
      <p>Backend API Monitoring</p>

      <div className="health-card">
        <h2>FastAPI Health Status</h2>

        <h3 className={status === 'Connected' ? 'online' : 'offline'}>
          ● {status}
        </h3>

        {health && (
          <div>
            <p>Service: {health.service}</p>
            <p>API: {health.api}</p>
            <p>Port: {health.port}</p>
            <p>Status: {health.status}</p>
          </div>
        )}
      </div>

      <div className="health-card">
        <h2>Test Endpoint (/test)</h2>
        <button className="test-btn" onClick={runTestEndpoint}>
          Call /test
        </button>

        {testError && <p className="offline">{testError}</p>}

        {testResult && (
          <div>
            <p>Message: {testResult.message}</p>
            <p>Endpoint: {testResult.endpoint}</p>
            <p>Status: {testResult.status}</p>
            <p>Timestamp: {testResult.timestamp}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
