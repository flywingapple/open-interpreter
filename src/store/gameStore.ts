import { create } from 'zustand';

export type GameState = 'MENU' | 'PLAYING' | 'GAMEOVER';
export type ActionState = 'IDLE' | 'WALK' | 'ATTACK' | 'DEFEND' | 'HIT' | 'DEAD';

export interface PlayerState {
  id: 1 | 2;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  action: ActionState;
  facing: 'LEFT' | 'RIGHT';
  width: number;
  height: number;
  isAttacking: boolean;
  isDefending: boolean;
  attackTimer: number;
  hitTimer: number;
}

interface GameContext {
  gameState: GameState;
  player1: PlayerState;
  player2: PlayerState;
  winner: 1 | 2 | null;
  setGameState: (state: GameState) => void;
  updatePlayer: (id: 1 | 2, updates: Partial<PlayerState>) => void;
  resetGame: () => void;
  setWinner: (winner: 1 | 2) => void;
}

const initialPlayer1: PlayerState = {
  id: 1,
  x: 100,
  y: 0, // Ground level is 0
  hp: 100,
  maxHp: 100,
  action: 'IDLE',
  facing: 'RIGHT',
  width: 60,
  height: 80,
  isAttacking: false,
  isDefending: false,
  attackTimer: 0,
  hitTimer: 0,
};

const initialPlayer2: PlayerState = {
  id: 2,
  x: 640,
  y: 0,
  hp: 120,
  maxHp: 120,
  action: 'IDLE',
  facing: 'LEFT',
  width: 70,
  height: 80,
  isAttacking: false,
  isDefending: false,
  attackTimer: 0,
  hitTimer: 0,
};

export const useGameStore = create<GameContext>((set) => ({
  gameState: 'MENU',
  player1: { ...initialPlayer1 },
  player2: { ...initialPlayer2 },
  winner: null,

  setGameState: (state) => set({ gameState: state }),
  
  updatePlayer: (id, updates) => set((state) => ({
    ...state,
    [id === 1 ? 'player1' : 'player2']: {
      ...state[id === 1 ? 'player1' : 'player2'],
      ...updates
    }
  })),

  resetGame: () => set({
    gameState: 'PLAYING',
    player1: { ...initialPlayer1 },
    player2: { ...initialPlayer2 },
    winner: null,
  }),

  setWinner: (winner) => set({ winner, gameState: 'GAMEOVER' }),
}));
