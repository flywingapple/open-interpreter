import { useEffect, useRef } from 'react';
import { useGameStore, PlayerState } from '../store/gameStore';

const GRAVITY = 0.5;
const GROUND_Y = 0; // Relative to the container bottom
const STAGE_WIDTH = 800;
const P1_SPEED = 5;
const P2_SPEED = 3.5;
const ATTACK_DURATION = 20; // frames
const HIT_STUN_DURATION = 15; // frames

// Key mappings
const KEYS = {
  // Player 1
  w: false,
  a: false,
  s: false,
  d: false,
  j: false, // Attack
  k: false, // Defend
  // Player 2
  ArrowUp: false,
  ArrowLeft: false,
  ArrowDown: false,
  ArrowRight: false,
  1: false, // Attack
  2: false, // Defend
};

export const useGameLoop = () => {
  const requestRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key === '1' || e.key === '2' ? e.key : e.key;
      if (KEYS.hasOwnProperty(key)) {
        KEYS[key as keyof typeof KEYS] = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key === '1' || e.key === '2' ? e.key : e.key;
      if (KEYS.hasOwnProperty(key)) {
        KEYS[key as keyof typeof KEYS] = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const gameLoop = (time: number) => {
    if (!lastTimeRef.current) lastTimeRef.current = time;
    const deltaTime = time - lastTimeRef.current;

    // Run physics at roughly 60fps
    if (deltaTime >= 16) {
      updatePhysics();
      lastTimeRef.current = time;
    }

    requestRef.current = requestAnimationFrame(gameLoop);
  };

  const updatePhysics = () => {
    const state = useGameStore.getState();
    if (state.gameState !== 'PLAYING') return;

    let p1 = { ...state.player1 };
    let p2 = { ...state.player2 };

    // Process Player 1
    processPlayer(1, p1, p2, KEYS.a, KEYS.d, KEYS.j, KEYS.k, P1_SPEED);
    // Process Player 2
    processPlayer(2, p2, p1, KEYS.ArrowLeft, KEYS.ArrowRight, KEYS['1'], KEYS['2'], P2_SPEED);

    // Update state
    state.updatePlayer(1, p1);
    state.updatePlayer(2, p2);

    // Check Win Condition
    if (p1.hp <= 0 && state.gameState === 'PLAYING') {
      p1.action = 'DEAD';
      state.updatePlayer(1, p1);
      state.setWinner(2);
    } else if (p2.hp <= 0 && state.gameState === 'PLAYING') {
      p2.action = 'DEAD';
      state.updatePlayer(2, p2);
      state.setWinner(1);
    }
  };

  const processPlayer = (
    id: 1 | 2,
    p: PlayerState,
    opponent: PlayerState,
    leftKey: boolean,
    rightKey: boolean,
    attackKey: boolean,
    defendKey: boolean,
    speed: number
  ) => {
    // Cannot move if dead, hit, or attacking
    if (p.action === 'DEAD') return;

    if (p.hitTimer > 0) {
      p.hitTimer--;
      if (p.hitTimer <= 0) p.action = 'IDLE';
      // Push back when hit
      p.x += p.facing === 'LEFT' ? 2 : -2;
      return;
    }

    if (p.attackTimer > 0) {
      p.attackTimer--;
      if (p.attackTimer <= 0) {
        p.isAttacking = false;
        p.action = 'IDLE';
      } else if (p.attackTimer === Math.floor(ATTACK_DURATION / 2)) {
        // Attack logic at specific frame
        checkCollisionAndHit(p, opponent);
      }
      return;
    }

    if (defendKey) {
      p.action = 'DEFEND';
      p.isDefending = true;
      return;
    } else {
      p.isDefending = false;
    }

    if (attackKey && p.action !== 'ATTACK') {
      p.action = 'ATTACK';
      p.isAttacking = true;
      p.attackTimer = ATTACK_DURATION;
      return;
    }

    // Movement
    let moved = false;
    if (leftKey) {
      p.x -= speed;
      p.facing = 'LEFT';
      moved = true;
    }
    if (rightKey) {
      p.x += speed;
      p.facing = 'RIGHT';
      moved = true;
    }

    // Boundary constraints
    p.x = Math.max(0, Math.min(STAGE_WIDTH - p.width, p.x));

    if (moved) {
      p.action = 'WALK';
    } else {
      p.action = 'IDLE';
    }

    // Auto face opponent if not explicitly moving away
    if (!moved && p.action === 'IDLE') {
       p.facing = p.x < opponent.x ? 'RIGHT' : 'LEFT';
    }
  };

  const checkCollisionAndHit = (attacker: PlayerState, defender: PlayerState) => {
    // Attack hitbox based on facing
    const attackRange = 50;
    let hitXStart = attacker.facing === 'RIGHT' ? attacker.x + attacker.width : attacker.x - attackRange;
    let hitXEnd = attacker.facing === 'RIGHT' ? attacker.x + attacker.width + attackRange : attacker.x;

    const defenderXStart = defender.x;
    const defenderXEnd = defender.x + defender.width;

    // Check 1D overlap on X axis
    if (hitXStart < defenderXEnd && hitXEnd > defenderXStart) {
      if (defender.isDefending) {
        // Blocked - maybe tiny chip damage or none
        defender.hp -= 1;
        // Small pushback
        defender.x += attacker.facing === 'RIGHT' ? 5 : -5;
      } else {
        // Hit
        const damage = attacker.id === 1 ? 10 : 15; // P2 does more damage (heavy mech)
        defender.hp -= damage;
        defender.action = 'HIT';
        defender.hitTimer = HIT_STUN_DURATION;
      }
    }
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(requestRef.current!);
  }, []);
};
