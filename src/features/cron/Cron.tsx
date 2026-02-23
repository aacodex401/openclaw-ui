import { useState } from 'react'
import { Play, Pause, Trash2, Plus, Clock } from 'lucide-react'

interface CronJob {
  id: string
  name: string
  schedule: string
  sessionTarget: string
  enabled: boolean
  lastRun: string | null
  nextRun: string
}

const mockJobs: CronJob[] = [
  {
    id: '1',
    name: 'Daily AI Digest',
    schedule: '0 8 * * *',
    sessionTarget: 'isolated',
    enabled: true,
    lastRun: '2026-02-23 08:00',
    nextRun: '2026-02-24 08:00',
  },
  {
    id: '2',
    name: 'Weekly Review',
    schedule: '0 9 * * 1',
    sessionTarget: 'main',
    enabled: true,
    lastRun: '2026-02-17 09:00',
    nextRun: '2026-02-24 09:00',
  },
  {
    id: '3',
    name: 'Email Check',
    schedule: '0 */4 * * *',
    sessionTarget: 'isolated',
    enabled: false,
    lastRun: null,
    nextRun: '—',
  },
]

export function Cron() {
  const [jobs, setJobs] = useState(mockJobs)

  const toggleJob = (id: string) => {
    setJobs(jobs.map(job => 
      job.id === id ? { ...job, enabled: !job.enabled } : job
    ))
  }

  const runJob = (id: string) => {
    alert(`Running job ${id}... (This will call the Gateway API)`)
  }

  const deleteJob = (id: string) => {
    if (confirm('Delete this job?')) {
      setJobs(jobs.filter(job => job.id !== id))
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Scheduled Jobs</h1>
          <p className="text-muted-foreground mt-1">
            Manage cron jobs and scheduled tasks
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 transition-colors">
          <Plus className="h-4 w-4" />
          New Job
        </button>
      </div>

      <div className="rounded-lg border border-border overflow-hidden">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Job</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Schedule</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Target</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Last Run</th>
              <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Next Run</th>
              <th className="text-right px-6 py-3 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {jobs.map((job) => (
              <tr key={job.id} className={`hover:bg-muted/30 ${!job.enabled ? 'opacity-50' : ''}`}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <Clock className={`h-4 w-4 ${job.enabled ? 'text-primary' : 'text-muted-foreground'}`} />
                    <div>
                      <div className="font-medium">{job.name}</div>
                      <div className="text-xs text-muted-foreground">{job.id}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-mono text-sm">{job.schedule}</td>
                <td className="px-6 py-4 text-sm">{job.sessionTarget}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{job.lastRun || '—'}</td>
                <td className="px-6 py-4 text-sm">{job.nextRun}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => runJob(job.id)}
                      className="p-2 rounded hover:bg-muted transition-colors"
                      title="Run now"
                    >
                      <Play className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => toggleJob(job.id)}
                      className="p-2 rounded hover:bg-muted transition-colors"
                      title={job.enabled ? 'Disable' : 'Enable'}
                    >
                      <Pause className={`h-4 w-4 ${job.enabled ? '' : 'text-muted-foreground'}`} />
                    </button>
                    <button
                      onClick={() => deleteJob(job.id)}
                      className="p-2 rounded hover:bg-muted transition-colors text-red-500"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
