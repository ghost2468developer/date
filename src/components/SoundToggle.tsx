import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { isSoundEnabled, setSoundEnabled, playPopSound } from '../utils/audio';

export const SoundToggle: React.FC = () => {
  const [enabled, setEnabled] = useState<boolean>(isSoundEnabled());

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    if (next) {
      playPopSound();
    }
  };

  return (
    <button
      onClick={handleToggle}
      title={enabled ? 'Mute sound effects' : 'Enable sound effects'}
      className="fixed top-4 right-4 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-md hover:shadow-lg border border-pink-200/70 text-pink-600 hover:text-pink-700 transition-all duration-200 hover:scale-105 active:scale-95 text-xs font-semibold"
      aria-label="Toggle Sound Effects"
    >
      {enabled ? (
        <>
          <Volume2 className="w-4 h-4 text-pink-500 animate-pulse" />
          <span className="hidden sm:inline">Sound ON</span>
          <span className="flex space-x-0.5 items-end h-3">
            <span className="w-0.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></span>
            <span className="w-0.5 h-3 bg-pink-500 rounded-full animate-bounce [animation-delay:0.15s]"></span>
            <span className="w-0.5 h-2 bg-pink-400 rounded-full animate-bounce [animation-delay:0.3s]"></span>
          </span>
        </>
      ) : (
        <>
          <VolumeX className="w-4 h-4 text-gray-400" />
          <span className="hidden sm:inline text-gray-500">Muted</span>
        </>
      )}
    </button>
  );
};
