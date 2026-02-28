// Mutable shared state for duel system (same pattern as npcStore.js)
export const duelState = {
  active: false,
  opponent: null,
  phase: 'idle', // 'idle' | 'countdown' | 'fighting' | 'victory' | 'defeat'
}
