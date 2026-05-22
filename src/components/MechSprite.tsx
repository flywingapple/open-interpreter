import React from 'react';
import { ActionState } from '../store/gameStore';

interface MechSpriteProps {
  color: 'red' | 'blue';
  action: ActionState;
  facing: 'LEFT' | 'RIGHT';
}

export const MechSprite: React.FC<MechSpriteProps> = ({ color, action, facing }) => {
  // CSS classes based on action for simple animation effects
  const baseClasses = 'relative w-full h-full transition-transform duration-75';
  
  // Transform scaleX for facing
  const scale = facing === 'LEFT' ? 'scale-x-[-1]' : 'scale-x-100';

  // Animation classes
  let animClass = '';
  if (action === 'IDLE') animClass = 'animate-[bounce_2s_infinite]';
  if (action === 'WALK') animClass = 'animate-[bounce_0.5s_infinite]';
  if (action === 'ATTACK') animClass = 'translate-x-4 rotate-12';
  if (action === 'DEFEND') animClass = 'opacity-80 -translate-y-1';
  if (action === 'HIT') animClass = 'opacity-50 -rotate-12 translate-x-[-10px]';
  if (action === 'DEAD') animClass = 'opacity-20 rotate-90 translate-y-10 grayscale';

  const primary = color === 'red' ? 'bg-red-500' : 'bg-blue-500';
  const secondary = color === 'red' ? 'bg-red-800' : 'bg-blue-800';
  const eyeColor = color === 'red' ? 'bg-yellow-300' : 'bg-cyan-300';

  return (
    <div className={`${baseClasses} ${scale} ${animClass}`} style={{ imageRendering: 'pixelated' }}>
      {/* Simple Pixel Art Mech composed of divs */}
      
      {/* Head */}
      <div className={`absolute top-[10%] left-[30%] w-[40%] h-[30%] ${primary} border-4 border-gray-900`}>
        {/* Eye/Visor */}
        <div className={`absolute top-[20%] right-[10%] w-[40%] h-[20%] ${eyeColor} shadow-[0_0_8px_currentColor]`} />
      </div>
      
      {/* Body */}
      <div className={`absolute top-[40%] left-[20%] w-[60%] h-[40%] ${secondary} border-4 border-gray-900`}>
        {/* Core detail */}
        <div className="absolute top-[20%] left-[20%] w-[30%] h-[30%] bg-gray-700" />
      </div>

      {/* Left Arm */}
      <div className={`absolute top-[45%] left-[5%] w-[20%] h-[35%] ${primary} border-4 border-gray-900 origin-top`} 
           style={{ transform: action === 'ATTACK' ? 'rotate(-60deg)' : action === 'DEFEND' ? 'rotate(45deg) translate(10px, -10px)' : 'none' }} />

      {/* Right Arm (Weapon/Shield) */}
      <div className={`absolute top-[45%] right-[5%] w-[25%] h-[30%] ${primary} border-4 border-gray-900 origin-top z-10`}
           style={{ transform: action === 'ATTACK' ? 'rotate(-90deg) scale(1.5)' : action === 'DEFEND' ? 'rotate(-45deg) scale(1.2)' : 'none' }}>
        {action === 'ATTACK' && (
          <div className="absolute -bottom-[20px] left-[10%] w-[80%] h-[30px] bg-yellow-400 animate-pulse" />
        )}
      </div>

      {/* Legs */}
      <div className={`absolute top-[80%] left-[25%] w-[20%] h-[20%] bg-gray-800 border-4 border-gray-900 ${action === 'WALK' ? 'animate-[bounce_0.3s_infinite_alternate]' : ''}`} />
      <div className={`absolute top-[80%] right-[25%] w-[20%] h-[20%] bg-gray-800 border-4 border-gray-900 ${action === 'WALK' ? 'animate-[bounce_0.3s_infinite_alternate-reverse]' : ''}`} />
    </div>
  );
};
