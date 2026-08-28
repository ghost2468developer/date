import React, { useEffect, useState, useCallback } from 'react';
import confetti from 'canvas-confetti';
import {
  Heart,
  Sparkles,
  Calendar,
  UtensilsCrossed,
  CheckCircle2,
  PartyPopper,
  Music2,
  Copy,
  Check,
  Send,
  Coffee,
} from 'lucide-react';
import { playCelebrationFanfare, playPopSound } from '../utils/audio';
import { formatWhatsAppInternational, formatPhoneDisplay } from '../utils/phone';

interface YesCelebrationViewProps {
  crushName: string;
  senderName: string;
  whatsappNumber?: string;
  onReset: () => void;
  onOpenPersonalize?: () => void;
}

export interface DateOption {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  badge: string;
  desc: string;
  highlights: string[];
  themeColor: string;
  bgGradient: string;
}

export const MAIN_DATE_OPTIONS: DateOption[] = [
  {
    id: 'hungry-lion',
    title: 'Hungry Lion Date',
    subtitle: 'Big Boss Crispy Feast',
    emoji: '🦁🍗',
    badge: 'Extra Crispy 🔥',
    desc: 'Golden crunchy chicken pieces, spicy jumbo chips, ice-cold Krushers, and maximum flavor.',
    highlights: ['Big Boss Fried Chicken', 'Seasoned Golden Chips', 'Ice Cold Krushers', 'King Size Joy'],
    themeColor: 'border-amber-400 text-amber-900',
    bgGradient: 'from-amber-500/10 via-orange-500/10 to-red-500/10',
  },
  {
    id: 'kfc',
    title: 'KFC Date',
    subtitle: 'Finger Lickin’ Good',
    emoji: '🍗🥤',
    badge: 'Streetwise Classic 👑',
    desc: 'Streetwise 2 or 3, dunked zinger wings, creamy mash & gravy, warm coleslaw, and bubbly sodas.',
    highlights: ['Dunked Wings', 'Streetwise Box & Chips', 'Creamy Mash & Gravy', 'Cold Sodas'],
    themeColor: 'border-red-500 text-red-900',
    bgGradient: 'from-red-500/10 via-rose-500/10 to-pink-500/10',
  },
  {
    id: 'kota-date',
    title: 'Kota Date',
    subtitle: 'Ultimate Township Masterpiece',
    emoji: '🍞🧀',
    badge: 'Local Favorite 💯',
    desc: 'Quarter loaf scooped and loaded high with hot slap chips, melted cheese slice, polony, egg, and spicy atchar.',
    highlights: ['Warm Quarter Loaf', 'Loaded Slap Chips & Cheese', 'Spicy Atchar & Polony', 'Pure Happiness'],
    themeColor: 'border-yellow-500 text-yellow-900',
    bgGradient: 'from-yellow-500/10 via-amber-500/10 to-orange-500/10',
  },
  {
    id: 'fish-and-chips',
    title: 'Fish and Chips',
    subtitle: 'Crispy Coastal Vibes',
    emoji: '🐟🍟',
    badge: 'Salt & Vinegar King 🌊',
    desc: 'Fresh golden-battered hake, mountain of traditional slap chips dripping in salt and vinegar, with sweet tartar dip.',
    highlights: ['Crispy Battered Hake', 'Hot Slap Chips with Vinegar', 'Creamy Tartar Sauce', 'Wrapped in Paper Warmth'],
    themeColor: 'border-blue-400 text-blue-900',
    bgGradient: 'from-blue-500/10 via-cyan-500/10 to-sky-500/10',
  },
];

const drinkOptions = [
  { id: 'stoney', name: 'Cold Stoney Kwetsa 🍺', icon: '⚡' },
  { id: 'krusher', name: 'Strawberry / Oreo Krusher 🥤', icon: '🍓' },
  { id: 'coke', name: 'Ice Cold 2L Coca-Cola 🧊', icon: '🥤' },
  { id: 'fanta', name: 'Fanta Orange / Pine 🍊', icon: '🍍' },
  { id: 'icecream', name: 'Soft Serve Cone 🍦', icon: '🍦' },
];

const timingOptions = [
  'This Friday Evening 🌙',
  'Saturday Sunset Vibe 🌅',
  'Sunday Chill Session ☀️',
  'Right Now / Whenever You Say! 🏃💨',
];

type DanceMode = 'wiggle' | 'bounce' | 'disco' | 'salsa';

export const YesCelebrationView: React.FC<YesCelebrationViewProps> = ({
  crushName,
  senderName,
  whatsappNumber = '',
  onOpenPersonalize,
}) => {
  const [danceMode, setDanceMode] = useState<DanceMode>('wiggle');
  const [selectedDate, setSelectedDate] = useState<DateOption>(MAIN_DATE_OPTIONS[0]);
  const [selectedDrink, setSelectedDrink] = useState(drinkOptions[0]);
  const [selectedTime, setSelectedTime] = useState(timingOptions[0]);
  const [copied, setCopied] = useState(false);
  const [showSecretLetter, setShowSecretLetter] = useState(false);

  // Confetti celebrations
  const fireConfetti = useCallback(() => {
    confetti({
      particleCount: 85,
      angle: 60,
      spread: 80,
      origin: { x: 0, y: 0.7 },
      colors: ['#ec4899', '#f43f5e', '#eab308', '#f97316', '#3b82f6'],
    });
    confetti({
      particleCount: 85,
      angle: 120,
      spread: 80,
      origin: { x: 1, y: 0.7 },
      colors: ['#ec4899', '#f43f5e', '#eab308', '#f97316', '#3b82f6'],
    });
    confetti({
      particleCount: 50,
      spread: 100,
      origin: { x: 0.5, y: 0.38 },
      shapes: ['circle', 'square'],
      colors: ['#ff1493', '#ffd700', '#ff4500', '#00bfff'],
    });
  }, []);

  useEffect(() => {
    playCelebrationFanfare();
    fireConfetti();

    const timer1 = setTimeout(() => fireConfetti(), 600);
    const timer2 = setTimeout(() => fireConfetti(), 1400);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [fireConfetti]);

  const handleDanceChange = (mode: DanceMode) => {
    playPopSound();
    setDanceMode(mode);
    if (mode === 'disco') {
      fireConfetti();
    }
  };

  const getPuppyDanceClass = () => {
    switch (danceMode) {
      case 'wiggle':
        return 'animate-dance-wiggle';
      case 'bounce':
        return 'animate-bounce';
      case 'disco':
        return 'animate-rainbow-glow animate-dance-wiggle';
      case 'salsa':
        return 'animate-gentle-sway';
      default:
        return 'animate-dance-wiggle';
    }
  };

  const getShareText = () => {
    const crush = crushName || 'I';
    const sender = senderName ? `@${senderName}` : 'you';
    return `🎉 YEYYY!! ${crush} said YES to a date with ${sender}!\n\n🍽️ Chosen Date: ${selectedDate.title} ${selectedDate.emoji} (${selectedDate.subtitle})\n🥤 Drink/Side: ${selectedDrink.name}\n📅 When: ${selectedTime}\n\nCan't wait for our feast!! 🥰🍗✨`;
  };

  const handleCopyPass = () => {
    playPopSound();
    navigator.clipboard.writeText(getShareText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const cleanPhone = formatWhatsAppInternational(whatsappNumber);
  const displayPhone = formatPhoneDisplay(whatsappNumber);

  const handleSendWhatsApp = () => {
    playPopSound();
    const text = encodeURIComponent(getShareText());
    if (cleanPhone) {
      window.open(`https://wa.me/${cleanPhone}?text=${text}`, '_blank');
    } else {
      window.open(`https://wa.me/?text=${text}`, '_blank');
    }
  };

  return (
    <div className="relative z-10 w-full max-w-4xl mx-auto px-4 py-8 sm:py-12 animate-in fade-in zoom-in-95 duration-500">
      {/* Top Banner Celebration */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-pink-500/15 via-rose-500/20 to-amber-500/20 border border-pink-300 backdrop-blur-md shadow-sm text-rose-700 font-fredoka font-semibold text-sm sm:text-base mb-4 animate-pulse">
          <PartyPopper className="w-4 h-4 text-rose-500" />
          <span>SHE SAID YES! • TIME TO CELEBRATE & EAT! 🍗🎉</span>
          <PartyPopper className="w-4 h-4 text-rose-500" />
        </div>

        {/* Big YEYYY Title */}
        <h1 className="text-5xl sm:text-7xl md:text-8xl font-fredoka font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500 drop-shadow-sm mb-3">
          YEYYY!! 🎉🥳
        </h1>
        <p className="text-xl sm:text-2xl md:text-3xl font-caveat font-bold text-rose-700 max-w-2xl mx-auto">
          Best answer ever! The puppy is dancing and our date is officially locked in! 🥰💖
        </p>
      </div>

      {/* Dancing Puppy Stage Card */}
      <div className="relative bg-white/90 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-2xl border-4 border-pink-200/80 mb-10 overflow-hidden text-center">
        <div className="absolute top-3 left-6 text-2xl animate-spin [animation-duration:8s]">✨</div>
        <div className="absolute top-6 right-8 text-2xl animate-bounce [animation-duration:2s]">🎵</div>
        <div className="absolute bottom-6 left-8 text-2xl animate-bounce [animation-delay:0.5s]">🎶</div>
        <div className="absolute bottom-4 right-10 text-2xl animate-pulse">🍗</div>

        {/* Dancing Puppy Image */}
        <div className="relative inline-block mx-auto mb-6">
          <div
            className={`relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gradient-to-b from-pink-100 to-amber-50 transition-all duration-300 ${getPuppyDanceClass()}`}
          >
            <img
              src="/images/dancing-puppy.png"
              alt="Happy Dancing Puppy"
              className="w-full h-full object-cover select-none"
              onError={(e) => {
                e.currentTarget.src =
                  'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=600&auto=format&fit=crop&q=80';
              }}
            />

            <div className="absolute top-3 right-3 px-2.5 py-1 bg-amber-400/95 text-amber-950 text-xs font-bold rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>Dancing Puppy Active!</span>
            </div>
          </div>

          <div className="absolute -top-3 -right-3 w-11 h-11 bg-pink-500 text-white rounded-full shadow-lg flex items-center justify-center text-xl animate-bounce">
            🎉
          </div>
          <div className="absolute -bottom-2 -left-3 w-10 h-10 bg-amber-400 text-white rounded-full shadow-lg flex items-center justify-center text-lg animate-pulse">
            ⭐
          </div>
        </div>

        {/* Puppy dance controls */}
        <div className="mb-4">
          <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2.5 flex items-center justify-center gap-1.5">
            <Music2 className="w-4 h-4 text-pink-500" />
            <span>Puppy Victory Dance Moves:</span>
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => handleDanceChange('wiggle')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-fredoka font-semibold transition-all cursor-pointer ${
                danceMode === 'wiggle'
                  ? 'bg-pink-500 text-white shadow-md scale-105'
                  : 'bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200'
              }`}
            >
              💃 Wiggle Groove
            </button>
            <button
              onClick={() => handleDanceChange('bounce')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-fredoka font-semibold transition-all cursor-pointer ${
                danceMode === 'bounce'
                  ? 'bg-pink-500 text-white shadow-md scale-105'
                  : 'bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200'
              }`}
            >
              🚀 Happy Bounces
            </button>
            <button
              onClick={() => handleDanceChange('disco')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-fredoka font-semibold transition-all cursor-pointer ${
                danceMode === 'disco'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-md scale-105 animate-pulse'
                  : 'bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200'
              }`}
            >
              🪩 Disco Fireworks
            </button>
            <button
              onClick={() => handleDanceChange('salsa')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-fredoka font-semibold transition-all cursor-pointer ${
                danceMode === 'salsa'
                  ? 'bg-pink-500 text-white shadow-md scale-105'
                  : 'bg-pink-50 text-pink-700 hover:bg-pink-100 border border-pink-200'
              }`}
            >
              🌹 Gentle Sway
            </button>
          </div>
        </div>

        {/* Replay Confetti Button */}
        <div className="inline-flex gap-3">
          <button
            onClick={() => {
              playCelebrationFanfare();
              fireConfetti();
            }}
            className="px-4 py-2 rounded-xl bg-pink-100 hover:bg-pink-200 text-pink-700 text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            <span>More Confetti & Fanfare! 🎊</span>
          </button>
        </div>
      </div>

      {/* Date Options Section: Hungry Lion, KFC, Kota Date, Fish and Chips */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-9 shadow-xl border-2 border-pink-200 mb-10">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 text-rose-700 text-xs font-bold uppercase tracking-wider mb-2">
            <UtensilsCrossed className="w-3.5 h-3.5" />
            <span>The Main Event • Choose Where We're Going</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-fredoka font-bold text-gray-900">
            Pick Our Date Spot! 🍽️✨
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-1 max-w-md mx-auto">
            Choose between these 4 legendary date options — which one is your heart (and stomach) calling for?
          </p>
        </div>

        {/* The 4 Date Options Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {MAIN_DATE_OPTIONS.map((opt) => {
            const isSelected = selectedDate.id === opt.id;
            return (
              <div
                key={opt.id}
                onClick={() => {
                  playPopSound();
                  setSelectedDate(opt);
                }}
                className={`relative rounded-3xl p-5 sm:p-6 border-3 transition-all duration-200 cursor-pointer flex flex-col justify-between overflow-hidden text-left ${
                  isSelected
                    ? 'border-rose-500 bg-gradient-to-br from-rose-50 via-pink-50 to-amber-50 shadow-xl scale-[1.02] ring-4 ring-rose-200'
                    : 'border-gray-200 bg-gray-50/80 hover:border-pink-300 hover:bg-pink-50/40 hover:shadow-md'
                }`}
              >
                {/* Selection indicator pill */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-4xl filter drop-shadow-sm">{opt.emoji}</span>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-1 rounded-full ${
                        isSelected
                          ? 'bg-rose-600 text-white shadow-sm'
                          : 'bg-white border border-gray-200 text-gray-600'
                      }`}
                    >
                      {opt.badge}
                    </span>
                    {isSelected && (
                      <div className="w-6 h-6 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md animate-bounce">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Title and details */}
                <div>
                  <h3 className="font-fredoka font-bold text-xl sm:text-2xl text-gray-900 mb-0.5">
                    {opt.title}
                  </h3>
                  <p className="font-caveat font-bold text-base text-rose-600 mb-2">
                    {opt.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">
                    {opt.desc}
                  </p>
                </div>

                {/* Highlighting tags */}
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-200/60">
                  {opt.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/90 border border-gray-200/80 text-gray-700"
                    >
                      ✓ {h}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Step 2: Drinks & Sweet Treats */}
        <div className="mb-6 pt-2 border-t border-pink-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
            <Coffee className="w-4 h-4 text-pink-500" />
            <span>2. What Are We Washing It Down With? (Drink / Dessert)</span>
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {drinkOptions.map((drink) => {
              const isSelected = selectedDrink.id === drink.id;
              return (
                <button
                  key={drink.id}
                  onClick={() => {
                    playPopSound();
                    setSelectedDrink(drink);
                  }}
                  className={`p-3 rounded-2xl text-center border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-rose-50 border-rose-500 shadow-sm scale-105 ring-2 ring-rose-200'
                      : 'bg-gray-50/80 border-gray-200 hover:border-pink-300 hover:bg-pink-50/30'
                  }`}
                >
                  <div className="text-2xl mb-1">{drink.icon}</div>
                  <div className="text-xs font-semibold text-gray-800">
                    {drink.name}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 3: Date Timing */}
        <div className="pt-2 border-t border-pink-100">
          <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-pink-500" />
            <span>3. Best Day & Time for Our Date?</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
            {timingOptions.map((t) => {
              const isSelected = selectedTime === t;
              return (
                <button
                  key={t}
                  onClick={() => {
                    playPopSound();
                    setSelectedTime(t);
                  }}
                  className={`px-3 py-2.5 rounded-xl text-xs font-semibold border-2 transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'bg-rose-500 text-white border-rose-600 shadow-md scale-[1.02]'
                      : 'bg-gray-50/80 border-gray-200 text-gray-700 hover:bg-pink-50/40 hover:border-pink-300'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Official Date Boarding Pass / Keepsake Ticket */}
      <div className="relative bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 rounded-3xl p-1 shadow-2xl mb-10 overflow-hidden">
        <div className="bg-white rounded-[22px] p-6 sm:p-8">
          {/* Ticket Header */}
          <div className="flex flex-wrap items-center justify-between border-b-2 border-dashed border-pink-200 pb-4 mb-4 gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center text-2xl">
                🎫
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-rose-500">
                  Official Date Pass
                </span>
                <h4 className="text-lg font-fredoka font-bold text-gray-900">
                  {selectedDate.title.toUpperCase()} VIP PASS
                </h4>
              </div>
            </div>
            <div className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-700 text-xs font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>DATE BOOKED & GUARANTEED 💕</span>
            </div>
          </div>

          {/* Ticket Body Details */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div>
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                VIP Date
              </span>
              <span className="font-fredoka font-bold text-gray-800 text-base">
                {crushName || 'The Prettiest Girl ✨'}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                Treating You
              </span>
              <span className="font-fredoka font-bold text-gray-800 text-base">
                {senderName || 'Your Date Partner 🐶'}
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                Food & Spot
              </span>
              <span className="font-fredoka font-bold text-rose-600 text-sm flex items-center gap-1">
                <span>{selectedDate.emoji}</span>
                <span className="truncate">{selectedDate.title}</span>
              </span>
            </div>
            <div>
              <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider block">
                Scheduled For
              </span>
              <span className="font-fredoka font-bold text-gray-800 text-sm">
                {selectedTime}
              </span>
            </div>
          </div>

          {/* Chosen Drink / Side badge */}
          <div className="mb-5 px-3.5 py-2 rounded-xl bg-pink-50 border border-pink-200/80 flex items-center justify-between text-xs">
            <span className="text-gray-600 font-medium">
              🥤 Refreshment Selected:
            </span>
            <span className="font-fredoka font-bold text-pink-700">
              {selectedDrink.name}
            </span>
          </div>

          {/* Barcode & Share Action Footer */}
          <div className="pt-4 border-t-2 border-dashed border-pink-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="font-mono text-xs tracking-widest text-gray-400 select-none">
                ||| | |||| ||| |||| | ||| 🍗 {new Date().getFullYear()}-YES
              </div>
              <span className="text-xs text-rose-600 font-caveat font-bold text-base">
                Unlimited fries, laughter and love 🥰
              </span>
            </div>

            {/* Quick Share / Text Buttons */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyPass}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-700 text-xs font-semibold flex items-center justify-center gap-1.5 border border-pink-200 transition-all active:scale-95 cursor-pointer shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Copied Details!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-pink-600" />
                    <span>Copy Date Plan</span>
                  </>
                )}
              </button>

              <button
                onClick={handleSendWhatsApp}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Text Me The Plan! (WhatsApp)</span>
              </button>
            </div>
          </div>

          {/* WhatsApp Destination Info */}
          <div className="mt-3 pt-2.5 border-t border-pink-100 flex flex-wrap items-center justify-between text-[11px] text-gray-500">
            {cleanPhone ? (
              <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Direct WhatsApp active: <strong>{displayPhone}</strong></span>
              </span>
            ) : (
              <span className="text-gray-500">
                💬 Opens WhatsApp to send the date plan to {senderName || 'you'}
              </span>
            )}
            {onOpenPersonalize && (
              <button
                onClick={onOpenPersonalize}
                className="text-pink-600 hover:text-pink-700 font-semibold underline underline-offset-2 ml-auto cursor-pointer"
              >
                Change Number
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Love Letter Envelope */}
      <div className="text-center mb-8">
        <button
          onClick={() => {
            playPopSound();
            setShowSecretLetter(!showSecretLetter);
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white/90 hover:bg-white text-rose-700 border border-pink-200 shadow-md font-fredoka font-semibold text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
        >
          <span>💌</span>
          <span>
            {showSecretLetter ? 'Close Secret Note' : 'Click to Read My Little Note For You'}
          </span>
          <Heart className="w-4 h-4 text-rose-500 fill-current" />
        </button>

        {showSecretLetter && (
          <div className="mt-4 max-w-md mx-auto bg-amber-50/95 rounded-3xl p-6 border-2 border-amber-200 shadow-xl text-left font-caveat text-xl text-gray-800 leading-relaxed animate-in zoom-in-95 duration-300">
            <p className="mb-2 font-bold text-rose-700 text-2xl">
              Dear {crushName || 'Cutie'},
            </p>
            <p className="mb-2">
              You really just made my entire week by saying yes! Whether we are devouring crispy Hungry Lion, grabbing a KFC bucket, splitting a massive loaded Kota, or chilling over hot fish and chips with extra vinegar, I just want to spend quality time laughing with you.
            </p>
            <p className="mb-2">
              My treat, all the good vibes, and zero stress. See you soon! 💕
            </p>
            <p className="text-right font-bold text-rose-600 mt-4">
              Yours truly, <br />
              {senderName || 'Your date partner 🐶'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
