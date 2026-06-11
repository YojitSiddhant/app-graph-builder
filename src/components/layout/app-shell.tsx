import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import {
  ReactFlowCanvas,
  type ReactFlowCanvasHandle,
} from '@/components/canvas/reactflow-canvas'
import { LeftRail } from '@/components/layout/left-rail'
import { MobilePanel } from '@/components/layout/mobile-panel'
import { RightPanel } from '@/components/layout/right-panel'
import { TopBar } from '@/components/layout/top-bar'
import { useApps } from '@/features/apps/hooks/use-apps'
import type { GraphNode } from '@/types/graph'
import {
  selectSelectedAppId,
  useAppStore,
} from '@/store/app-store'

export function AppShell() {
  const appsQuery = useApps()
  const canvasRef = useRef<ReactFlowCanvasHandle | null>(null)
  const [selectedNode, setSelectedNode] = useState<GraphNode | null>(null)
  const selectedAppId = useAppStore(selectSelectedAppId)
  const setSelectedApp = useAppStore((state) => state.setSelectedApp)
  const openMobilePanel = useAppStore((state) => state.openMobilePanel)
  const closeMobilePanel = useAppStore((state) => state.closeMobilePanel)
  const handleSelectedNodeChange = useCallback((node: GraphNode | null) => {
    setSelectedNode(node)
  }, [setSelectedNode])
  const handleUpdateSelectedNode = useCallback(
    (updates: Partial<GraphNode['data']>) => {
      canvasRef.current?.updateSelectedNodeData(updates)
    },
    [],
  )

  useEffect(() => {
    if (!selectedAppId && appsQuery.data?.[0]) {
      setSelectedApp(appsQuery.data[0].id)
    }
  }, [appsQuery.data, selectedAppId, setSelectedApp])

  const resolvedSelectedAppId = selectedAppId ?? appsQuery.data?.[0]?.id ?? null
  const selectedAppName = useMemo(
    () => appsQuery.data?.find((app) => app.id === resolvedSelectedAppId)?.name ?? null,
    [appsQuery.data, resolvedSelectedAppId],
  )

  return (
    <div className="relative h-[100svh] overflow-hidden bg-background text-foreground">
      <TopBar
        onMenuClick={openMobilePanel}
        onFitClick={() => canvasRef.current?.fitView()}
      />
      <LeftRail />
      <RightPanel
        selectedAppId={resolvedSelectedAppId}
        onSelectApp={setSelectedApp}
        selectedNode={selectedNode}
        onUpdateSelectedNode={handleUpdateSelectedNode}
      />
      <MobilePanel
        onClose={closeMobilePanel}
        selectedAppId={resolvedSelectedAppId}
        onSelectApp={setSelectedApp}
        selectedNode={selectedNode}
      />

      <main className="absolute inset-x-0 bottom-0 top-16 overflow-hidden lg:pl-[72px] lg:pr-[384px]">
        <div className="mx-auto flex h-full max-w-[1600px] items-stretch p-3 sm:p-4 lg:p-4">
          <section className="flex h-full min-w-0 flex-1 min-h-0">
            <ReactFlowCanvas
              ref={canvasRef}
              appId={resolvedSelectedAppId}
              appName={selectedAppName}
              onSelectedNodeChange={handleSelectedNodeChange}
            />
          </section>
        </div>
      </main>
    </div>
  )
}
