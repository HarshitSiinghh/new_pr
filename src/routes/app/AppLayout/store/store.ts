import { create } from 'zustand'

type Store = {
  sidebarOpen: boolean
  toggleSidebar: () => void
}

const useStore = create<Store>((set) => ({
  sidebarOpen: false,
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}))

export default useStore
