import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, MessageSquare, Settings, FileText, Clock } from 'lucide-react'

export function AgentDetail() {
  const { agentId } = useParams()

  // TODO: Fetch from Gateway API
  const agent = {
    id: agentId,
    name: agentId === 'main' ? 'Byte' : agentId,
    emoji: agentId === 'main' ? '⚡' : '🤖',
    model: 'claude-opus-4',
    workspace: `workspace${agentId !== 'main' ? '-' + agentId : ''}`,
    description: 'Primary assistant and coordinator',
  }

  return (
    <div className="p-8">
      {/* Back link */}
      <Link
        to="/agents"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Agents
      </Link>

      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <div className="text-5xl">{agent.emoji}</div>
        <div>
          <h1 className="text-3xl font-bold">{agent.name}</h1>
          <p className="text-muted-foreground">{agent.id}</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <Link
          to={`/chat?agent=${agent.id}`}
          className="rounded-lg border border-border bg-card p-4 hover:bg-muted/50 transition-colors flex items-center gap-3"
        >
          <MessageSquare className="h-5 w-5 text-primary" />
          <span>Start Chat</span>
        </Link>
        <button className="rounded-lg border border-border bg-card p-4 hover:bg-muted/50 transition-colors flex items-center gap-3 text-left">
          <FileText className="h-5 w-5 text-primary" />
          <span>View Memory</span>
        </button>
        <button className="rounded-lg border border-border bg-card p-4 hover:bg-muted/50 transition-colors flex items-center gap-3 text-left">
          <Clock className="h-5 w-5 text-primary" />
          <span>Scheduled Jobs</span>
        </button>
        <button className="rounded-lg border border-border bg-card p-4 hover:bg-muted/50 transition-colors flex items-center gap-3 text-left">
          <Settings className="h-5 w-5 text-primary" />
          <span>Edit Config</span>
        </button>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-8">
        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold mb-4">Configuration</h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Model</dt>
              <dd className="font-mono">{agent.model}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Workspace</dt>
              <dd className="font-mono">{agent.workspace}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Thinking</dt>
              <dd>high</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-lg border border-border bg-card p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Sessions</h2>
          <div className="text-sm text-muted-foreground">
            No active sessions
          </div>
        </div>
      </div>
    </div>
  )
}
