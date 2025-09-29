"use client"

import { create } from "zustand"

type State = {
  watchlist: string[]
  enableCommunity: boolean
}
type Actions = {
  toggleWatchlist: (symbol: string) => void
  setEnableCommunity: (v: boolean) => void
}

export const useAppStore = create<State & Actions>((set, get) => ({
  watchlist: [],
  enableCommunity: true,
  toggleWatchlist: (symbol: string) => {
    const curr = get().watchlist
    set({
      watchlist: curr.includes(symbol) ? curr.filter((s) => s !== symbol) : [...curr, symbol],
    })
  },
  setEnableCommunity: (v: boolean) => set({ enableCommunity: v }),
}))
