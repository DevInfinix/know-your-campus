import { create } from 'zustand';

const useStore = create((set) => ({
  // UI State
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  // User State (can be synced with Firebase Auth)
  user: null,
  setUser: (user) => set({ user }),

  // Map State (for global access if needed)
  currentMapId: null,
  setCurrentMapId: (id) => set({ currentMapId: id }),
}));

export default useStore;
