import React from 'react';
import { useGameStore } from '../store/gameStore';
import { useGameLoop } from '../hooks/useGameLoop';
import { MechSprite } from './MechSprite';
import { BattleUI } from './UI';
import { Menu } from './Menu';
import { GameOver } from './GameOver';

export const GameStage: React.FC = () => {
  const gameState = useGameStore(state => state.gameState);
  const p1 = useGameStore(state => state.player1);
  const p2 = useGameStore(state => state.player2);

  // Initialize game loop
  useGameLoop();

  return (
    <div className="w-full h-screen bg-gray-950 flex items-center justify-center overflow-hidden font-mono selection:bg-transparent">
      {/* Main Game Container - Fixed aspect ratio 800x600 */}
      <div 
        className="relative bg-gray-800 border-8 border-gray-700 shadow-2xl overflow-hidden"
        style={{ width: '800px', height: '600px' }}
      >
        {/* Background / Environment */}
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900 via-gray-900 to-black">
          {/* Simple Grid/Floor */}
          <div className="absolute bottom-0 w-full h-1/4 bg-gray-900 border-t-4 border-cyan-800"
               style={{ backgroundImage: 'linear-gradient(cyan 1px, transparent 1px), linear-gradient(90deg, cyan 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.2 }} />
          
          {/* Cyberpunk Sun/Moon */}
          <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-b from-yellow-400 to-pink-600 rounded-full blur-[2px] opacity-80" />
        </div>

        {/* Players */}
        <div 
          className="absolute bottom-0 z-20"
          style={{ 
            left: `${p1.x}px`, 
            width: `${p1.width}px`, 
            height: `${p1.height}px`,
            bottom: `${p1.y + 100}px` // 100px above bottom to stand on the "grid"
          }}
        >
          <MechSprite color="red" action={p1.action} facing={p1.facing} />
        </div>

        <div 
          className="absolute bottom-0 z-20"
          style={{ 
            left: `${p2.x}px`, 
            width: `${p2.width}px`, 
            height: `${p2.height}px`,
            bottom: `${p2.y + 100}px`
          }}
        >
          <MechSprite color="blue" action={p2.action} facing={p2.facing} />
        </div>

        {/* Overlays */}
        {gameState === 'PLAYING' && <BattleUI />}
        {gameState === 'MENU' && <Menu />}
        {gameState === 'GAMEOVER' && <GameOver />}
        
        {/* Scanline CRT Effect */}
        <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.1)_50%)] bg-[length:100%_4px] z-40" />
      </div>
    </div>
  );
};
