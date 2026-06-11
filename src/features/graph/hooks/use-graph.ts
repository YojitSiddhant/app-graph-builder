import { useQuery } from '@tanstack/react-query'

import { fetchGraph } from '@/mocks/api/graph'

const GRAPH_QUERY_KEY = ['graph'] as const

export function useGraph(appId?: string | null) {
  return useQuery({
    queryKey: [...GRAPH_QUERY_KEY, appId] as const,
    queryFn: () => {
      if (!appId) {
        throw new Error('No app selected')
      }

      return fetchGraph(appId)
    },
    enabled: Boolean(appId),
    staleTime: 5 * 60 * 1000,
  })
}
