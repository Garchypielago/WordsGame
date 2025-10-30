import { create } from 'zustand';
import { BattleState } from './api';

interface GameStore {
  gameState: 'idle' | 'battle' | 'victory' | 'defeat';
  runId: number | null;
  battleState: BattleState | null;
  setGameState: (state: 'idle' | 'battle' | 'victory' | 'defeat') => void;
  setRunId: (id: number) => void;
  setBattleState: (state: BattleState) => void;
}

export const useStore = create<GameStore>((set) => ({
  gameState: 'idle',
  runId: null,
  battleState: null,
  setGameState: (state) => set({ gameState: state }),
  setRunId: (id) => set({ runId: id }),
  setBattleState: (state) => set({ battleState: state })
}));