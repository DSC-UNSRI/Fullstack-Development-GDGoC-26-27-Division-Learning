import { create } from 'zustand'
import type { SectionId } from '@/types'

interface AppState {
  activeSection: SectionId
  isPreloaderDone: boolean
  setActiveSection: (section: SectionId) => void
  setPreloaderDone: (done: boolean) => void
}

export const useAppStore = create<AppState>((set) => ({
  activeSection: 'home',
  isPreloaderDone: false,
  setActiveSection: (section) => set({ activeSection: section }),
  setPreloaderDone: (done) => set({ isPreloaderDone: done }),
}))
