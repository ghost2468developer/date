import { useState, useEffect } from 'react';
import { Heart, Sparkles, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { FloatingHearts } from './components/FloatingHearts';
import { SoundToggle } from './components/SoundToggle';
import { ShatterNoButton } from './components/ShatterNoButton';
import { CryingPuppyView } from './components/CryingPuppyView';
import { YesCelebrationView } from './components/YesCelebrationView';
import { PersonalizeModal } from './components/PersonalizeModal';
import { playPopSound } from './utils/audio';

export function App() {
  // Personalization fields with URL search params support
  const [crushName, setCrushName] = useState('My Favorite Person');
  const [senderName, setSenderName] = useState('');
  const [questionText, setQuestionText] = useState('Will you go on a date with me?');
  const [whatsappNumber, setWhatsappNumber] = useState(() => {
    return localStorage.getItem('crush_wa_phone') || '0848248737';
  });
  const [showPersonalize, setShowPersonalize] = useState(false);

  // Core application states
  const [appState, setAppState] = useState<'asking' | 'celebration'>('asking');
  const [isNoButtonBroken, setIsNoButtonBroken] = useState(false);
  const [showCryingPuppy, setShowCryingPuppy] = useState(false);
  const [shatterCount, setShatterCount] = useState(0);

  // Initialize from URL search params on mount
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const toParam = params.get('to');
      const fromParam = params.get('from');
      const qParam = params.get('q');
      const phoneParam = params.get('phone') || params.get('wa');

      if (toParam) setCrushName(toParam);
      if (fromParam) setSenderName(fromParam);
      if (qParam) setQuestionText(qParam);
      if (phoneParam) {
        setWhatsappNumber(phoneParam);
        localStorage.setItem('crush_wa_phone', phoneParam);
      }
    } catch {
      // Ignore URL parsing errors
    }
  }, []);

  // When "No" button is pressed/shattered
  const handleNoShatter = () => {
    setIsNoButtonBroken(true);
    setShatterCount((prev) => prev + 1);
    setShowCryingPuppy(true);
  };

  // When she repairs the button
  const handleGlueButtonBack = () => {
    setShowCryingPuppy(false);
    setIsNoButtonBroken(false);
  };

  // When she presses "YES"
  const handleSayYes = () => {
    playPopSound();
    setShowCryingPuppy(false);
    setAppState('celebration');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Reset to initial asking state
  const handleReset = () => {
    playPopSound();
    setAppState('asking');
    setIsNoButtonBroken(false);
    setShowCryingPuppy(false);
    setShatterCount(0);
  };

  // The Yes button grows larger every time she tries to press "No"
  const yesButtonScale = Math.min(1.4, 1 + shatterCount * 0.12);

  return (
    <main className="min-h-screen w-full relative bg-gradient-to-br from-pink-100 via-rose-50 to-purple-100 flex flex-col items-center justify-between text-gray-800 overflow-x-hidden selection:bg-pink-200 selection:text-pink-900 font-outfit">
      {/* Ambient Floating Hearts & Sparkles */}
      <FloatingHearts intensity={appState === 'celebration' ? 'celebration' : 'normal'} />

      {/* Top Floating Controls */}
      <div className="fixed top-4 left-4 z-40 flex items-center gap-2">
        <button
          onClick={() => {
            playPopSound();
            setShowPersonalize(true);
          }}
          className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-md hover:shadow-lg border border-pink-200 text-pink-600 hover:text-pink-700 transition-all hover:scale-105 active:scale-95 text-xs font-semibold cursor-pointer"
          title="Personalize names & link"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Personalize</span>
        </button>

        {appState === 'celebration' && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/80 backdrop-blur-md shadow-md hover:shadow-lg border border-pink-200 text-gray-600 hover:text-gray-800 transition-all hover:scale-105 active:scale-95 text-xs font-semibold cursor-pointer"
            title="Start over"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Try Again</span>
          </button>
        )}
      </div>

      <SoundToggle />

      {/* Main Content Area */}
      <div className="w-full flex-1 flex flex-col items-center justify-center relative z-10 px-4 py-12">
        {appState === 'asking' ? (
          /* Asking Screen */
          <div className="w-full max-w-xl mx-auto text-center flex flex-col items-center">
            {/* Cute Header Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-pink-200/80 shadow-sm text-pink-600 text-xs sm:text-sm font-semibold mb-6 animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
              <span>A very important question for you</span>
              <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            </div>

            {/* Cute Puppy Mascot with Letter */}
            <div className="relative mb-6 group">
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-pink-50 ring-4 ring-pink-200/60 transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/images/romantic-puppy.png"
                  alt="Cute Puppy with Love Letter"
                  className="w-full h-full object-cover select-none"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&auto=format&fit=crop&q=80';
                  }}
                />
              </div>

              {/* Floating Heart over puppy */}
              <div className="absolute -top-3 -right-3 w-10 h-10 bg-white rounded-full shadow-lg border border-pink-200 flex items-center justify-center text-xl animate-bounce">
                💌
              </div>

              {senderName && (
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/90 backdrop-blur-md border border-pink-200 rounded-full shadow-md text-rose-600 text-xs font-caveat font-bold text-base whitespace-nowrap">
                  From: {senderName} 💕
                </div>
              )}
            </div>

            {/* Greeting & The Question */}
            <h2 className="text-xl sm:text-2xl font-caveat font-bold text-rose-600 mb-1">
              Hey {crushName}...
            </h2>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-fredoka font-bold text-gray-900 tracking-tight mb-4 drop-shadow-sm leading-tight">
              {questionText}
            </h1>

            <p className="text-sm sm:text-base text-gray-600 font-medium max-w-lg mx-auto mb-6">
              No pressure at all... but saying yes unlocks a feast of your choice: <span className="font-semibold text-rose-600">Hungry Lion 🦁</span>, <span className="font-semibold text-rose-600">KFC 🍗</span>, an authentic <span className="font-semibold text-rose-600">Kota date 🍞</span>, or hot <span className="font-semibold text-rose-600">Fish & Chips 🐟🍟</span>!
            </p>

            {/* The 2 Buttons: YES & NO */}
            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-6 min-h-[90px] mb-8">
              {/* YES BUTTON */}
              <button
                onClick={handleSayYes}
                style={{
                  transform: `scale(${yesButtonScale})`,
                  transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s',
                }}
                className="relative group px-8 py-4 rounded-2xl font-fredoka font-bold text-lg md:text-xl text-white bg-gradient-to-r from-pink-500 via-rose-500 to-red-500 hover:from-pink-600 hover:to-red-600 shadow-xl hover:shadow-2xl cursor-pointer active:scale-95 animate-pulse-glow"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Heart className="w-5 h-5 fill-current text-white animate-bounce" />
                  <span>YES! 💕</span>
                </span>
                <span className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>

              {/* NO BUTTON (Breaks into pieces) */}
              <ShatterNoButton
                onShatter={handleNoShatter}
                isBroken={isNoButtonBroken}
                shatterCount={shatterCount}
              />
            </div>

            {/* Guilt-trip / Hint reminder if broken */}
            {shatterCount > 0 && !isNoButtonBroken && (
              <p className="text-xs font-semibold text-rose-600 animate-pulse mb-4">
                ⚠️ Careful! That "No" button is super fragile and breaks puppy hearts!
              </p>
            )}

            {/* Perks of saying yes list */}
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-lg pt-2">
              <span className="px-3 py-1 rounded-full bg-white/80 border border-pink-200 text-rose-700 text-xs font-semibold shadow-xs">
                🦁 Hungry Lion Crispy Pieces
              </span>
              <span className="px-3 py-1 rounded-full bg-white/80 border border-pink-200 text-rose-700 text-xs font-semibold shadow-xs">
                🍗 KFC Dunked Wings
              </span>
              <span className="px-3 py-1 rounded-full bg-white/80 border border-pink-200 text-rose-700 text-xs font-semibold shadow-xs">
                🍞 Loaded Kota Date
              </span>
              <span className="px-3 py-1 rounded-full bg-white/80 border border-pink-200 text-rose-700 text-xs font-semibold shadow-xs">
                🐟 Hot Fish & Slap Chips
              </span>
            </div>
          </div>
        ) : (
          /* Celebration Screen with Dancing Puppy & Yeyyy */
          <YesCelebrationView
            crushName={crushName}
            senderName={senderName}
            whatsappNumber={whatsappNumber}
            onReset={handleReset}
            onOpenPersonalize={() => setShowPersonalize(true)}
          />
        )}
      </div>

      {/* Crying Puppy Modal Overlay when "No" breaks */}
      {showCryingPuppy && (
        <CryingPuppyView
          onSayYes={handleSayYes}
          onGlueBack={handleGlueButtonBack}
          shatterCount={shatterCount}
          crushName={crushName}
        />
      )}

      {/* Personalization Modal */}
      <PersonalizeModal
        isOpen={showPersonalize}
        onClose={() => setShowPersonalize(false)}
        crushName={crushName}
        senderName={senderName}
        questionText={questionText}
        whatsappNumber={whatsappNumber}
        onUpdate={(data) => {
          setCrushName(data.crushName || 'My Favorite Person');
          setSenderName(data.senderName);
          setQuestionText(data.questionText);
          setWhatsappNumber(data.whatsappNumber);
          localStorage.setItem('crush_wa_phone', data.whatsappNumber);
        }}
      />

      {/* Footer */}
      <footer className="relative z-10 w-full py-4 text-center text-xs text-pink-700/60 font-medium">
        Made with ❤️, puppy power 🐶, and lots of hope
      </footer>
    </main>
  );
}

export default App;
