import React from 'react';
import { useGameStore } from '../store/gameStore';

export const GameOver: React.FC = () => {
  const winner = useGameStore(state => state.winner);
  const resetGame = useGameStore(state => state.resetGame);

  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') resetGame();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [resetGame]);

  const winnerColor = winner === 1 ? 'text-red-500' : 'text-blue-500';
  const shadowColor = winner === 1 ? 'red' : 'blue';

  return (
    <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-50">
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-10" />

      <h2 className="text-4xl text-white font-mono mb-6 uppercase tracking-widest">
        GAME OVER
      </h2>

      <h1 className={`text-6xl font-black mb-16 uppercase tracking-widest ${winnerColor}`} style={{ textShadow: `0 0 20px ${shadowColor}` }}>
        PLAYER {winner} WINS!
      </h1>

      <button 
        onClick={resetGame}
        className="px-8 py-4 bg-gray-200 hover:bg-white text-black text-xl font-black border-b-8 border-gray-500 active:border-b-0 active:translate-y-2 transition-all"
      >
        PLAY AGAIN
      </button>
    </div>
  );
};
