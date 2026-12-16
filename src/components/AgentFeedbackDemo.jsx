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
      <App key={run} feedback={{ records, save }} />
      <details className="feedback-demo-tools">
        <summary>Prototype tools <span>· {payload.length} {payload.length === 1 ? 'rating' : 'ratings'}</span></summary>
        <div className="feedback-demo-panel">
          <div className="feedback-demo-heading">
            <div>
              <strong>Simulated feedback payload</strong>
              <p>Only submitted data is shown. Nothing leaves this page.</p>
            </div>
            <Button size="small" onClick={reset}>Reset demo</Button>
          </div>
          <pre aria-label="Simulated feedback payload">{JSON.stringify(payload, null, 2)}</pre>
        </div>
      </details>
    </div>
  )
}
