import { useState } from 'react'
import { githubModels, githubRepositories } from '../data'
import './GitHubSettingsCard.css'

export function SettingsSuggestion({ value, onSelect }) {
  const query = value.trim().toLowerCase()
  if (!query.startsWith('@github') || !'@github settings'.startsWith(query) || query === '@github settings') return null
  return <button className="github-command" type="button" onClick={onSelect}>@GitHub <strong>settings</strong></button>
}

export default function GitHubSettingsCard({ settings, onFinish }) {
  const [repository, setRepository] = useState(settings.repository)
  const [model, setModel] = useState(settings.model)
  const [editing, setEditing] = useState(null)
  return (
    <form className="adaptive-card github-settings" aria-label="GitHub settings" onSubmit={e => {
      e.preventDefault()
      onFinish({ repository, model })
    }}>
      <div className="card-title">Channel defaults</div>
      <p>Used for new conversations in this channel.</p>
      <section>
        <strong>Default repository</strong>
        {editing === 'repository' ? <select aria-label="Default repository" value={repository} onChange={e => setRepository(e.target.value)}>
          <option value="">Not set</option>
          {githubRepositories.map(repo => <option key={repo}>{repo}</option>)}
        </select> : <span>{repository || 'Not set'}</span>}
        {!editing && <div className="github-settings-actions">
          <button type="button" className="github-primary" aria-label={repository ? 'Change default repository' : 'Choose repository'} onClick={() => setEditing('repository')}>{repository ? 'Change' : 'Choose repository'}</button>
          {repository && <button type="button" onClick={() => { setRepository(''); setEditing('repository') }}>Clear</button>}
        </div>}
      </section>
      <section>
        <strong>Default model</strong>
        {editing === 'model' ? <select aria-label="Default model" value={model} onChange={e => setModel(e.target.value)}>
          {githubModels.map(name => <option key={name}>{name}</option>)}
        </select> : <span>{model}</span>}
        {!editing && <div className="github-settings-actions">
          <button type="button" className="github-primary" aria-label="Change default model" onClick={() => setEditing('model')}>Change</button>
        </div>}
      </section>
      {editing && <div className="github-settings-actions">
        <button type="submit">Save</button>
        <button type="button" onClick={() => onFinish(null)}>Cancel</button>
      </div>}
    </form>
  )
}
