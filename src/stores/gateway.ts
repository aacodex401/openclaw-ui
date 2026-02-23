import { create } from 'zustand'
import ky from 'ky'

interface GatewayStatus {
  ok: boolean
  version: string
  host: string
  model: string
}

interface GatewayStore {
  status: GatewayStatus | null
  loading: boolean
  error: string | null
  fetchStatus: () => Promise<void>
}

const api = ky.create({
  prefixUrl: '/api',
  timeout: 10000,
})

export const useGatewayStore = create<GatewayStore>((set) => ({
  status: null,
  loading: false,
  error: null,

  fetchStatus: async () => {
    set({ loading: true, error: null })
    try {
      const status = await api.get('status').json<GatewayStatus>()
      set({ status, loading: false })
    } catch (err) {
      set({ 
        error: err instanceof Error ? err.message : 'Failed to fetch status',
        loading: false 
      })
    }
  },
}))
