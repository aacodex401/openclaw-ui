// Agent types
export interface Agent {
  id: string
  name: string
  emoji: string
  model: string
  workspace: string
  description?: string
  thinking?: string
  spawn?: string[]
}

// Session types
export interface Session {
  key: string
  kind: string
  channel: string
  displayName: string
  model: string
  totalTokens: number
  updatedAt: number
}

// Message types
export interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  toolCalls?: ToolCall[]
}

export interface ToolCall {
  name: string
  arguments: Record<string, unknown>
  result?: unknown
}

// Cron types
export interface CronJob {
  id: string
  name?: string
  schedule: CronSchedule
  payload: CronPayload
  sessionTarget: 'main' | 'isolated'
  enabled: boolean
  lastRun?: string
  nextRun?: string
}

export interface CronSchedule {
  kind: 'at' | 'every' | 'cron'
  at?: string
  everyMs?: number
  expr?: string
  tz?: string
}

export interface CronPayload {
  kind: 'systemEvent' | 'agentTurn'
  text?: string
  message?: string
  model?: string
}

// Config types
export interface GatewayConfig {
  gateway?: {
    port?: number
    host?: string
  }
  agents?: Agent[]
  telegram?: unknown
  discord?: unknown
}

// API response types
export interface GatewayStatus {
  ok: boolean
  version: string
  host: string
  model: string
  uptime?: number
}

export interface ApiError {
  error: string
  message: string
}
