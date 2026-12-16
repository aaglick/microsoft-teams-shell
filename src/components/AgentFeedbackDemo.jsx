import { useState } from 'react'
import { Button } from '@fluentui/react-components'
import App from '../App'
import './AgentFeedbackDemo.css'

export default function AgentFeedbackDemo() {
  const [records, setRecords] = useState({})
  const [run, setRun] = useState(0)
  const payload = Object.values(records)

  function save(key, fields) {
    setRecords(previous => ({ ...previous, [key]: { ...previous[key], ...fields } }))
  }

  function reset() {
    setRecords({})
    setRun(previous => previous + 1)
  }

  return (
    <div className="feedback-demo">
      <header className="feedback-demo-toolbar" aria-label="Prototype controls">
        <details key={run} className="feedback-demo-tools">
          <summary>Prototype tools <span>· {payload.length} {payload.length === 1 ? 'rating' : 'ratings'}</span></summary>
          <div className="feedback-demo-panel">
            <strong>Simulated feedback payload</strong>
            <p>Only submitted data is shown. Nothing leaves this page.</p>
            <pre aria-label="Simulated feedback payload">{JSON.stringify(payload, null, 2)}</pre>
          </div>
        </details>
        <Button className="feedback-demo-reset" size="small" onClick={reset}>Reset demo</Button>
      </header>
      <App key={run} feedback={{ records, save }} />
    </div>
  )
}
