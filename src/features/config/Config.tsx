import { useState } from 'react'
import { Save, RefreshCw, AlertCircle } from 'lucide-react'

export function Config() {
  const [config, setConfig] = useState(`{
  "gateway": {
    "port": 18789,
    "host": "localhost"
  },
  "agents": [
    {
      "id": "main",
      "name": "Byte",
      "model": "anthropic/claude-opus-4-5",
      "workspace": "workspace"
    }
  ]
}`)
  const [hasChanges, setHasChanges] = useState(false)

  const handleChange = (value: string) => {
    setConfig(value)
    setHasChanges(true)
  }

  const handleSave = () => {
    // TODO: Call Gateway API to save config
    alert('Config saved! (This will call the Gateway API)')
    setHasChanges(false)
  }

  const handleRestart = () => {
    // TODO: Call Gateway restart API
    alert('Gateway restarting... (This will call the Gateway API)')
  }

  return (
    <div className="p-8 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold">Configuration</h1>
          <p className="text-muted-foreground mt-1">
            Edit openclaw.json
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleRestart}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            Restart Gateway
          </button>
          <button
            onClick={handleSave}
            disabled={!hasChanges}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Save className="h-4 w-4" />
            Save Changes
          </button>
        </div>
      </div>

      {hasChanges && (
        <div className="mb-4 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/20 flex items-center gap-2 text-sm text-yellow-500">
          <AlertCircle className="h-4 w-4" />
          You have unsaved changes
        </div>
      )}

      <div className="flex-1 rounded-lg border border-border overflow-hidden">
        <textarea
          value={config}
          onChange={(e) => handleChange(e.target.value)}
          className="w-full h-full p-4 font-mono text-sm bg-card resize-none focus:outline-none"
          spellCheck={false}
        />
      </div>
    </div>
  )
}
