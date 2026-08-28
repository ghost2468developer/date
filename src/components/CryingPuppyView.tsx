import React, { useState, useEffect } from 'react';
import { Heart, RefreshCw, Sparkles, AlertCircle } from 'lucide-react';
import { playPopSound, playCryingPuppySound } from '../utils/audio';

interface CryingPuppyViewProps {
  onSayYes: () => void;
  onGlueBack: () => void;
  shatterCount: number;
  crushName: string;
}

const sadMessages = [
  "Wait... the puppy was already picturing our Hungry Lion feast! 🦁🍗💔",
  "A single tear fell... who says no to a warm loaded Kota date?! 🍞😭",
  "The puppy was literally ready to split a KFC bucket with you! 🍗💧",
  "Not even the hot crispy Fish and Chips with vinegar could convince you?! 🐟🍟🥺",
  "Emergency: The puppy demands you reconsider for the love of good food! 🐶✨",
];

export const CryingPuppyView: React.FC<CryingPuppyViewProps> = ({
  onSayYes,
  onGlueBack,
  shatterCount,
  crushName,
}) => {
  const [currentMsgIndex, setCurrentMsgIndex] = useState(0);

  useEffect(() => {
    // Pick message based on count or random
    const idx = (shatterCount - 1) % sadMessages.length;
    setCurrentMsgIndex(Math.max(0, idx));
    playCryingPuppySound();
  }, [shatterCount]);

  const handleTapeClick = () => {
    playPopSound();
    onGlueBack();
  };

  const handleYesClick = () => {
    onSayYes();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-gradient-to-b from-rose-50 via-white to-pink-50 rounded-3xl p-6 sm:p-8 shadow-2xl border-4 border-pink-200/80 text-center overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Subtle decorative background glow */}
        <div className="absolute -top-16 -left-16 w-40 h-40 bg-pink-300/30 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-40 h-40 bg-rose-300/30 rounded-full blur-2xl pointer-events-none" />

        {/* Warning pill */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100/90 border border-rose-300/60 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3">
          <AlertCircle className="w-3.5 h-3.5 text-rose-500" />
          <span>Heartbreak Alert #{shatterCount}</span>
        </div>

        {/* Header */}
        <h2 className="text-2xl sm:text-3xl font-fredoka font-bold text-gray-800 mb-1">
          Wait, {crushName || 'my crush'}... 🥺
        </h2>
        <p className="text-rose-600 font-fredoka text-base sm:text-lg mb-4">
          {sadMessages[currentMsgIndex]}
        </p>

        {/* Crying Puppy Image Container with Animated Tears */}
        <div className="relative inline-block mx-auto mb-5">
          <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-pink-100 ring-4 ring-pink-200/60">
            <img
              src="/images/crying-puppy.png"
              alt="Crying Puppy"
              className="w-full h-full object-cover select-none"
              onError={(e) => {
                // Fallback in case of rendering glitch
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80';
              }}
            />

            {/* Left Eye Stream Tears */}
            <div className="absolute top-[48%] left-[34%] pointer-events-none">
              <span className="inline-block text-cyan-400 text-xl animate-tear-fall-1 drop-shadow">
                💧
              </span>
            </div>
            <div className="absolute top-[52%] left-[36%] pointer-events-none">
              <span className="inline-block text-cyan-400 text-sm animate-tear-fall-3 drop-shadow">
                💧
              </span>
            </div>

            {/* Right Eye Stream Tears */}
            <div className="absolute top-[48%] right-[34%] pointer-events-none">
              <span className="inline-block text-cyan-400 text-xl animate-tear-fall-2 drop-shadow">
                💧
              </span>
            </div>
            <div className="absolute top-[52%] right-[36%] pointer-events-none">
              <span className="inline-block text-cyan-400 text-sm animate-tear-fall-1 drop-shadow">
                💧
              </span>
            </div>

            {/* Sad puppy badge */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 backdrop-blur-sm rounded-full text-white text-xs font-medium flex items-center gap-1.5">
              <span>💔</span>
              <span>Devastated puppy</span>
            </div>
          </div>

          {/* Broken Heart Floating Icon */}
          <div className="absolute -top-2 -right-2 w-10 h-10 bg-white rounded-full shadow-lg border border-pink-200 flex items-center justify-center text-xl animate-bounce">
            💔
          </div>
        </div>

        {/* Sadness Meter */}
        <div className="mb-6 max-w-xs mx-auto bg-pink-100/80 rounded-2xl p-2.5 border border-pink-200">
          <div className="flex justify-between items-center text-xs font-semibold text-pink-700 mb-1 px-1">
            <span>Puppy Sadness Meter</span>
            <span className="font-bold text-rose-600">
              {Math.min(100, 75 + shatterCount * 10)}% 😭
            </span>
          </div>
          <div className="w-full h-3 bg-pink-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-400 to-rose-600 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, 75 + shatterCount * 10)}%` }}
            />
          </div>
          <p className="text-[11px] text-gray-500 mt-1 italic">
            Only a "YES" can dry these puppy tears! 🐶
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
          {/* Change mind to YES (Primary) */}
          <button
            onClick={handleYesClick}
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-fredoka font-bold text-white text-lg bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 hover:from-pink-600 hover:to-red-600 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer animate-pulse-glow"
          >
            <Heart className="w-5 h-5 fill-current" />
            <span>Make Puppy Happy! (YES 💕)</span>
            <Sparkles className="w-4 h-4" />
          </button>

          {/* Glue button back */}
          <button
            onClick={handleTapeClick}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-fredoka font-semibold text-gray-600 hover:text-gray-800 bg-white hover:bg-gray-50 border border-gray-200 shadow-sm hover:shadow transition-all duration-200 text-sm cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-gray-500" />
            <span>Glue Button Back 🩹</span>
          </button>
        </div>
      </div>
    </div>
  );
};
