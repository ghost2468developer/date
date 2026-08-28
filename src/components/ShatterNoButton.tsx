import React, { useState, useRef, useEffect, useCallback } from 'react';
import { playShatterSound, playCryingPuppySound } from '../utils/audio';

interface Shard {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  rotSpeed: number;
  width: number;
  height: number;
  clipPath: string;
  color: string;
  opacity: number;
}

interface ShatterNoButtonProps {
  onShatter: () => void;
  isBroken: boolean;
  shatterCount: number;
}

// Generate irregular polygon clip paths for shards
function getRandomPolygonClip(): string {
  const clips = [
    'polygon(0% 0%, 100% 0%, 50% 100%)',
    'polygon(50% 0%, 100% 100%, 0% 100%)',
    'polygon(0% 0%, 100% 50%, 0% 100%)',
    'polygon(20% 0%, 100% 20%, 80% 100%, 0% 70%)',
    'polygon(0% 20%, 80% 0%, 100% 80%, 20% 100%)',
    'polygon(30% 0%, 100% 0%, 70% 100%, 0% 80%)',
    'polygon(0% 0%, 70% 30%, 100% 100%, 30% 70%)',
  ];
  return clips[Math.floor(Math.random() * clips.length)];
}

export const ShatterNoButton: React.FC<ShatterNoButtonProps> = ({
  onShatter,
  isBroken,
  shatterCount,
}) => {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [shards, setShards] = useState<Shard[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);
  const [crackEffect, setCrackEffect] = useState(false);
  const [dodgeOffset, setDodgeOffset] = useState({ x: 0, y: 0 });
  const animFrameRef = useRef<number | null>(null);

  // When broken, trigger shard physics
  const triggerBreak = useCallback(() => {
    if (isBroken || isAnimating) return;

    // Visual crack shake before shatter
    setCrackEffect(true);
    playShatterSound();
    playCryingPuppySound();

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const numCols = 6;
      const numRows = 4;
      const shardWidth = rect.width / numCols;
      const shardHeight = rect.height / numRows;

      const newShards: Shard[] = [];
      let shardId = 0;

      const shardColors = [
        '#f43f5e',
        '#fb7185',
        '#fda4af',
        '#e11d48',
        '#be123c',
        '#9f1239',
        '#ffffff',
        '#ffe4e6',
      ];

      for (let r = 0; r < numRows; r++) {
        for (let c = 0; c < numCols; c++) {
          const startX = rect.left + c * shardWidth + (Math.random() * 8 - 4);
          const startY = rect.top + r * shardHeight + (Math.random() * 6 - 3);

          // Center-out explosion force
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dirX = (startX - centerX) / (rect.width / 2);
          const dirY = (startY - centerY) / (rect.height / 2);

          const speed = 4 + Math.random() * 8;
          const angle = Math.atan2(dirY, dirX) + (Math.random() * 0.5 - 0.25);

          newShards.push({
            id: shardId++,
            x: startX,
            y: startY,
            vx: Math.cos(angle) * speed * (0.8 + Math.random() * 0.6),
            vy: Math.sin(angle) * speed - (3 + Math.random() * 5), // Launch upwards then fall
            rot: Math.random() * 360,
            rotSpeed: (Math.random() - 0.5) * 22,
            width: shardWidth * (0.9 + Math.random() * 0.4),
            height: shardHeight * (0.9 + Math.random() * 0.4),
            clipPath: getRandomPolygonClip(),
            color: shardColors[Math.floor(Math.random() * shardColors.length)],
            opacity: 1,
          });
        }
      }

      setShards(newShards);
      setIsAnimating(true);

      // Notify parent after slight moment for immediate visual crack
      setTimeout(() => {
        onShatter();
      }, 250);
    } else {
      onShatter();
    }
  }, [isBroken, isAnimating, onShatter]);

  // Physics animation loop for shards
  useEffect(() => {
    if (!isAnimating || shards.length === 0) return;

    let localShards = [...shards];
    const gravity = 0.55;
    const airResistance = 0.985;

    const loop = () => {
      let anyVisible = false;

      localShards = localShards.map((s) => {
        const nextVy = (s.vy + gravity) * airResistance;
        const nextVx = s.vx * airResistance;
        const nextX = s.x + nextVx;
        const nextY = s.y + nextVy;
        const nextRot = s.rot + s.rotSpeed;
        const nextOpacity = s.opacity - 0.014;

        if (nextOpacity > 0.05) {
          anyVisible = true;
        }

        return {
          ...s,
          x: nextX,
          y: nextY,
          vx: nextVx,
          vy: nextVy,
          rot: nextRot,
          opacity: Math.max(0, nextOpacity),
        };
      });

      setShards([...localShards]);

      if (anyVisible) {
        animFrameRef.current = requestAnimationFrame(loop);
      } else {
        setIsAnimating(false);
        setShards([]);
      }
    };

    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [isAnimating]);

  // Playful dodging on hover if repaired after multiple attempts
  const handleMouseEnter = () => {
    if (shatterCount >= 2 && !isBroken) {
      // Button gets scared and dodges a bit!
      const randomX = (Math.random() - 0.5) * 80;
      const randomY = (Math.random() - 0.5) * 40;
      setDodgeOffset({ x: randomX, y: randomY });
    }
  };

  const getButtonLabel = () => {
    if (shatterCount === 0) return 'No 😢';
    if (shatterCount === 1) return 'No (Taped 🩹)';
    if (shatterCount === 2) return 'No (Fragile! ⚠️)';
    return 'Are you sure?! 💔';
  };

  return (
    <>
      {/* Floating Shard Physics Layer */}
      {shards.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {shards.map((s) => (
            <div
              key={s.id}
              style={{
                position: 'fixed',
                left: `${s.x}px`,
                top: `${s.y}px`,
                width: `${s.width}px`,
                height: `${s.height}px`,
                backgroundColor: s.color,
                clipPath: s.clipPath,
                transform: `rotate(${s.rot}deg)`,
                opacity: s.opacity,
                boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                transition: 'none',
              }}
            />
          ))}
        </div>
      )}

      {/* The Button or Shattered Crater */}
      {!isBroken ? (
        <button
          ref={buttonRef}
          onClick={triggerBreak}
          onMouseEnter={handleMouseEnter}
          onTouchStart={triggerBreak}
          style={{
            transform: `translate(${dodgeOffset.x}px, ${dodgeOffset.y}px)`,
            transition: 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
          className={`relative group px-7 py-4 rounded-2xl font-fredoka font-semibold text-lg md:text-xl text-rose-700 bg-gradient-to-b from-rose-100 to-rose-200 hover:from-rose-200 hover:to-rose-300 border-2 border-rose-300/80 shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 cursor-pointer select-none overflow-hidden ${
            crackEffect ? 'animate-crack-shake' : ''
          }`}
        >
          {/* Subtle crack decals if repaired */}
          {shatterCount > 0 && (
            <span className="absolute top-1 right-2 text-xs opacity-70">🩹</span>
          )}
          {shatterCount > 1 && (
            <span className="absolute bottom-1 left-2 text-xs opacity-70">⚡</span>
          )}

          <span className="relative z-10 flex items-center justify-center gap-2">
            {getButtonLabel()}
          </span>

          {/* Hover hint */}
          <span className="absolute inset-0 bg-red-400/0 group-hover:bg-red-400/10 transition-colors pointer-events-none" />
        </button>
      ) : (
        /* Crater / Broken Remnants */
        <div className="relative inline-flex items-center justify-center px-6 py-3.5 rounded-2xl bg-gray-100/80 border-2 border-dashed border-gray-300 text-gray-400 font-fredoka text-sm select-none animate-pulse">
          <span>💥 *SHATTERED*</span>
          <span className="ml-1 text-xs opacity-75">💔</span>
        </div>
      )}
    </>
  );
};
