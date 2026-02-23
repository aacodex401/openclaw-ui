import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Activity, Bot, Clock, Zap } from 'lucide-react'
import { useGatewayStore } from '@/stores/gateway'

interface Agent {
  id: string
  name: string
  emoji: string
  model: string
  status: 'active' | 'idle' | 'error'
}

interface Stats {
  agents: number
  sessions: number
  crons: number
  uptime: string
}

export function Dashboard() {
  const { status, fetchStatus } = useGatewayStore()
  const [agents, setAgents] = useState<Agent[]>([])
  const [stats, setStats] = useState<Stats>({
    agents: 0,
    sessions: 0,
    crons: 0,
    uptime: '—'
  })

  useEffect(() => {
    fetchStatus()
    // TODO: Fetch agents and sessions from Gateway API
    // For now, use mock data
    setAgents([
      { id: 'main', name: 'Byte', emoji: '⚡', model: 'claude-opus-4', status: 'active' },
      { id: 'finance', name: 'Wolf', emoji: '🐺', model: 'claude-sonnet-4', status: 'idle' },
      { id: 'career', name: 'Border', emoji: '💼', model: 'claude-sonnet-4', status: 'idle' },
      { id: 'ioc', name: 'iOC', emoji: '🖥️', model: 'claude-sonnet-4', status: 'active' },
    ])
    setStats({
      agents: 4,
      sessions: 3,
      crons: 5,
      uptime: '14d 6h'
    })
  }, [fetchStatus])

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Overview of your OpenClaw instance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Agents"
          value={stats.agents}
          icon={<Bot className="h-5 w-5" />}
        />
        <StatCard
          title="Active Sessions"
          value={stats.sessions}
          icon={<Activity className="h-5 w-5" />}
        />
        <StatCard
          title="Scheduled Jobs"
          value={stats.crons}
          icon={<Clock className="h-5 w-5" />}
        />
        <StatCard
          title="Uptime"
          value={stats.uptime}
          icon={<Zap className="h-5 w-5" />}
        />
      </div>

      {/* Agents Grid */}
      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Agents</h2>
        <div className="grid grid-cols-4 gap-4">
          {agents.map((agent) => (
            <AgentCard key={agent.id} agent={agent} />
          ))}
        </div>
      </div>

      {/* Gateway Status */}
      <div className="rounded-lg border border-border bg-card p-6">
        <h2 className="text-xl font-semibold mb-4">Gateway Status</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Status</span>
            <span className={status?.ok ? 'text-green-500' : 'text-red-500'}>
              {status?.ok ? '● Connected' : '● Disconnected'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Version</span>
            <span>{status?.version || '—'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Host</span>
            <span>{status?.host || '—'}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ title, value, icon }: { title: string; value: string | number; icon: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div className="text-muted-foreground">{icon}</div>
      </div>
      <div className="mt-4">
        <div className="text-3xl font-bold">{value}</div>
        <div className="text-sm text-muted-foreground mt-1">{title}</div>
      </div>
    </div>
  )
}

function AgentCard({ agent }: { agent: Agent }) {
  return (
    <Link
      to={`/agents/${agent.id}`}
      className="rounded-lg border border-border bg-card p-4 hover:bg-muted/50 transition-colors"
    >
      <div className="flex items-center gap-3">
        <div className="text-2xl">{agent.emoji}</div>
        <div>
          <div className="font-medium">{agent.name}</div>
          <div className="text-xs text-muted-foreground">{agent.id}</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">{agent.model}</span>
        <span className={agent.status === 'active' ? 'text-green-500' : 'text-muted-foreground'}>
          ● {agent.status}
        </span>
      </div>
    </Link>
  )
}
