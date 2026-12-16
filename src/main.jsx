import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { FluentProvider, teamsLightTheme } from '@fluentui/react-components'
import './index.css'
import App from './App.jsx'
import AgentFeedbackDemo from './components/AgentFeedbackDemo'

const isFeedbackDemo = new URLSearchParams(window.location.search).get('demo') === 'agent-feedback'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FluentProvider theme={teamsLightTheme} className="fluent-root">
      {isFeedbackDemo ? <AgentFeedbackDemo /> : <App />}
    </FluentProvider>
  </StrictMode>,
)
