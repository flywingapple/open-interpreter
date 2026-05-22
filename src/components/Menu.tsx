import React from 'react';
import { useGameStore } from '../store/gameStore';

export const Menu: React.FC = () => {
  const setGameState = useGameStore(state => state.setGameState);

  // Allow starting with Enter key
  React.useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter') setGameState('PLAYING');
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [setGameState]);

  return (
    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center z-50">
      {/* Scanline overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-10" />
      
      <h1 className="text-6xl text-transparent bg-clip-text bg-gradient-to-b from-cyan-400 to-blue-600 font-black mb-12 uppercase tracking-widest" style={{ WebkitTextStroke: '2px #fff', textShadow: '0 0 20px cyan' }}>
        MECH BRAWL
      </h1>
      
      <div className="flex gap-16 mb-16 text-white font-mono bg-gray-900/80 p-6 border-4 border-gray-700">
        <div>
          <h2 className="text-red-400 text-xl mb-4 font-bold border-b-2 border-red-900 pb-2">PLAYER 1 (RED)</h2>
          <ul className="space-y-2 text-gray-300">
            <li>Move: <span className="text-yellow-400">W A S D</span></li>
            <li>Attack: <span className="text-yellow-400">J</span></li>
            <li>Defend: <span className="text-yellow-400">K</span></li>
          </ul>
        </div>
        
        <div>
          <h2 className="text-blue-400 text-xl mb-4 font-bold border-b-2 border-blue-900 pb-2">PLAYER 2 (BLUE)</h2>
          <ul className="space-y-2 text-gray-300">
            <li>Move: <span className="text-yellow-400">Arrows</span></li>
            <li>Attack: <span className="text-yellow-400">1</span> (Numpad)</li>
            <li>Defend: <span className="text-yellow-400">2</span> (Numpad)</li>
          </ul>
        </div>
      </div>

      <button 
        onClick={() => setGameState('PLAYING')}
        className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-black text-2xl font-black border-b-8 border-yellow-700 active:border-b-0 active:translate-y-2 transition-all animate-pulse"
      >
        PRESS START
      </button>
    </div>
  );
};
