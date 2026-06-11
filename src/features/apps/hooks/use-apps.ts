import { useQuery } from '@tanstack/react-query'

import { fetchApps } from '@/mocks/api/apps'

const APPS_QUERY_KEY = ['apps'] as const

export function useApps() {
  return useQuery({
    queryKey: APPS_QUERY_KEY,
    queryFn: fetchApps,
    staleTime: 5 * 60 * 1000,
  })
}
