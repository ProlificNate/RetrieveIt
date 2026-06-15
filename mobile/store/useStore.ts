import { create } from 'zustand';

interface FilterState {
  searchQuery: string;
  category: 'all' | 'lost' | 'found';
  setSearchQuery: (query: string) => void;
  setCategory: (cat: 'all' | 'lost' | 'found') => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: '',
  category: 'all',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategory: (cat) => set({ category: cat }),
}));

interface UserState {
  isOffline: boolean;
  refreshTimestamp: number;
  setOffline: (offline: boolean) => void;
  triggerRefresh: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  isOffline: false,
  refreshTimestamp: Date.now(),
  setOffline: (offline) => set({ isOffline: offline }),
  triggerRefresh: () => set({ refreshTimestamp: Date.now() }),
}));
