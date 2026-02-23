import { Link } from 'react-router-dom'
import { Bot, Settings } from 'lucide-react'

// TODO: Fetch from Gateway API
const mockAgents = [
  { id: 'main', name: 'Byte', emoji: '⚡', model: 'claude-opus-4', workspace: 'workspace', sessions: 3 },
  { id: 'finance', name: 'Wolf', emoji: '🐺', model: 'claude-sonnet-4', workspace: 'workspace-finance', sessions: 1 },
  { id: 'career', name: 'Border', emoji: '💼', model: 'claude-sonnet-4', workspace: 'workspace-career', sessions: 0 },
  { id: 'ioc', name: 'iOC', emoji: '🖥️', model: 'claude-sonnet-4', workspace: 'workspace-ioc', sessions: 1 },
  { id: 'eagle', name: 'Eagle', emoji: '🦅', model: 'claude-sonnet-4', workspace: 'workspace-eagle', sessions: 0 },
  { id: 'home', name: 'Lion', emoji: '🦁', model: 'claude-sonnet-4', workspace: 'workspace-home', sessions: 0 },
]

export function Agents() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Agents</h1>
        <p className="text-muted-foreground mt-1">
          Manage your AI agents
        </p>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Agent</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Model</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Workspace</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Sessions</th>
              <th className="text-right px-6 py-3 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {mockAgents.map((agent) => (
              <tr key={agent.id} className="hover:bg-muted/30">
                <td className="px-6 py-4">
                  <Link to={`/agents/${agent.id}`} className="flex items-center gap-3 hover:underline">
                    <span className="text-xl">{agent.emoji}</span>
                    <div>
                      <div className="font-medium">{agent.name}</div>
                      <div className="text-xs text-muted-foreground">{agent.id}</div>
                    </div>
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{agent.model}</td>
                <td className="px-6 py-4 text-sm font-mono text-muted-foreground">{agent.workspace}</td>
                <td className="px-6 py-4 text-sm">{agent.sessions}</td>
                <td className="px-6 py-4 text-right">
                  <Link
                    to={`/agents/${agent.id}`}
                    className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
                  >
                    <Settings className="h-4 w-4" />
                    Configure
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
