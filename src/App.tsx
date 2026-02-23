import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { Dashboard } from './features/dashboard/Dashboard'
import { Agents } from './features/agents/Agents'
import { AgentDetail } from './features/agents/AgentDetail'
import { Chat } from './features/chat/Chat'
import { Config } from './features/config/Config'
import { Cron } from './features/cron/Cron'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="agents" element={<Agents />} />
        <Route path="agents/:agentId" element={<AgentDetail />} />
        <Route path="chat" element={<Chat />} />
        <Route path="chat/:sessionKey" element={<Chat />} />
        <Route path="config" element={<Config />} />
        <Route path="cron" element={<Cron />} />
      </Route>
    </Routes>
  )
}

export default App
