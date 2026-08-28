import React, { useMemo } from 'react';

interface FloatingHeartsProps {
  intensity?: 'normal' | 'celebration';
}

export const FloatingHearts: React.FC<FloatingHeartsProps> = ({ intensity = 'normal' }) => {
  const count = intensity === 'celebration' ? 24 : 14;

  const hearts = useMemo(() => {
    const symbols = ['💖', '💕', '✨', '🌸', '💘', '⭐', '💗'];
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${(i * (100 / count) + Math.random() * 5).toFixed(1)}%`,
      bottom: `${-20 - Math.random() * 40}px`,
      size: `${14 + Math.random() * 18}px`,
      duration: `${7 + Math.random() * 6}s`,
      delay: `${Math.random() * 5}s`,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      opacity: 0.35 + Math.random() * 0.45,
    }));
  }, [count]);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="floating-heart select-none"
          style={{
            left: h.left,
            bottom: h.bottom,
            fontSize: h.size,
            animationDuration: h.duration,
            animationDelay: h.delay,
            opacity: h.opacity,
          }}
        >
          {h.symbol}
        </div>
      ))}
    </div>
  );
};
