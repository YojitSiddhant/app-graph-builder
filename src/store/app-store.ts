import { create } from 'zustand'

export type InspectorTab = 'config' | 'runtime'

type AppStoreState = {
  selectedAppId: string | null
  selectedNodeId: string | null
  isMobilePanelOpen: boolean
  activeInspectorTab: InspectorTab
  setSelectedApp: (id: string | null) => void
  setSelectedNode: (id: string | null) => void
  openMobilePanel: () => void
  closeMobilePanel: () => void
  setInspectorTab: (tab: InspectorTab) => void
}

export const useAppStore = create<AppStoreState>((set) => ({
  selectedAppId: null,
  selectedNodeId: null,
  isMobilePanelOpen: false,
  activeInspectorTab: 'config',
  setSelectedApp: (id) => set({ selectedAppId: id, selectedNodeId: null }),
  setSelectedNode: (id) => set({ selectedNodeId: id }),
  openMobilePanel: () => set({ isMobilePanelOpen: true }),
  closeMobilePanel: () => set({ isMobilePanelOpen: false }),
  setInspectorTab: (tab) => set({ activeInspectorTab: tab }),
}))

export const selectSelectedAppId = (state: AppStoreState) => state.selectedAppId
export const selectSelectedNodeId = (state: AppStoreState) => state.selectedNodeId
export const selectIsMobilePanelOpen = (state: AppStoreState) =>
  state.isMobilePanelOpen
export const selectActiveInspectorTab = (state: AppStoreState) =>
  state.activeInspectorTab
export const selectAppActions = (state: AppStoreState) => ({
  setSelectedApp: state.setSelectedApp,
  setSelectedNode: state.setSelectedNode,
  openMobilePanel: state.openMobilePanel,
  closeMobilePanel: state.closeMobilePanel,
  setInspectorTab: state.setInspectorTab,
})
