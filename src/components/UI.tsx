import React from 'react';
import { useGameStore } from '../store/gameStore';

export const HealthBar: React.FC<{ playerId: 1 | 2 }> = ({ playerId }) => {
  const player = useGameStore(state => playerId === 1 ? state.player1 : state.player2);
  const hpPercent = Math.max(0, (player.hp / player.maxHp) * 100);
  
  const barColor = hpPercent > 50 ? 'bg-green-500' : hpPercent > 20 ? 'bg-yellow-500' : 'bg-red-500';
  
  return (
    <div className={`flex flex-col ${playerId === 1 ? 'items-start' : 'items-end'} w-[40%]`}>
      <div className="text-white font-bold mb-2 font-mono" style={{ textShadow: '2px 2px 0 #000' }}>
        PLAYER {playerId} {playerId === 1 ? '(RED)' : '(BLUE)'}
      </div>
      <div className="w-full h-8 bg-gray-900 border-4 border-gray-700 relative overflow-hidden">
        <div 
          className={`h-full ${barColor} transition-all duration-150`} 
          style={{ 
            width: `${hpPercent}%`,
            float: playerId === 1 ? 'left' : 'right'
          }} 
        />
        {/* Pixel glare */}
        <div className="absolute top-0 left-0 w-full h-2 bg-white opacity-20" />
      </div>
    </div>
  );
};

export const BattleUI: React.FC = () => {
  return (
    <div className="absolute top-0 left-0 w-full p-6 flex justify-between z-50 pointer-events-none">
      <HealthBar playerId={1} />
      <div className="text-white text-4xl font-bold font-mono self-center animate-pulse" style={{ textShadow: '4px 4px 0 #000' }}>
        VS
      </div>
      <HealthBar playerId={2} />
    </div>
  );
};
