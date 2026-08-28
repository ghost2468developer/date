import React, { useState } from 'react';
import { Sparkles, Copy, Check, X, ExternalLink, MessageCircle, Phone } from 'lucide-react';
import { playPopSound } from '../utils/audio';
import { formatWhatsAppInternational } from '../utils/phone';

interface PersonalizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  crushName: string;
  senderName: string;
  questionText: string;
  whatsappNumber: string;
  onUpdate: (data: {
    crushName: string;
    senderName: string;
    questionText: string;
    whatsappNumber: string;
  }) => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({
  isOpen,
  onClose,
  crushName,
  senderName,
  questionText,
  whatsappNumber,
  onUpdate,
}) => {
  const [localCrush, setLocalCrush] = useState(crushName);
  const [localSender, setLocalSender] = useState(senderName);
  const [localQuestion, setLocalQuestion] = useState(questionText);
  const [localWhatsapp, setLocalWhatsapp] = useState(whatsappNumber);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const generateShareUrl = () => {
    const url = new URL(window.location.href);
    if (localCrush.trim()) url.searchParams.set('to', localCrush.trim());
    else url.searchParams.delete('to');

    if (localSender.trim()) url.searchParams.set('from', localSender.trim());
    else url.searchParams.delete('from');

    if (localWhatsapp.trim()) {
      const cleaned = formatWhatsAppInternational(localWhatsapp.trim());
      if (cleaned) url.searchParams.set('phone', cleaned);
    } else {
      url.searchParams.delete('phone');
    }

    if (localQuestion.trim() && localQuestion !== 'Will you go on a date with me?') {
      url.searchParams.set('q', localQuestion.trim());
    } else {
      url.searchParams.delete('q');
    }

    return url.toString();
  };

  const handleSave = () => {
    playPopSound();
    onUpdate({
      crushName: localCrush.trim(),
      senderName: localSender.trim(),
      questionText: localQuestion.trim() || 'Will you go on a date with me?',
      whatsappNumber: localWhatsapp.trim(),
    });
    onClose();
  };

  const handleCopyLink = () => {
    playPopSound();
    const url = generateShareUrl();
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border-2 border-pink-200 animate-in zoom-in-95 duration-200 text-left max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-2xl bg-pink-100 flex items-center justify-center text-pink-600">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-fredoka font-bold text-xl text-gray-900">
              Personalize & Add WhatsApp 💌
            </h3>
            <p className="text-xs text-gray-500">
              Set your names & WhatsApp number so her answer sends straight to your phone!
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 mb-5">
          {/* Her Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Her Name / Nickname
            </label>
            <input
              type="text"
              placeholder="e.g. Maya, Sarah, Cutie..."
              value={localCrush}
              onChange={(e) => setLocalCrush(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none text-sm font-medium transition-all"
            />
          </div>

          {/* Your Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Your Name
            </label>
            <input
              type="text"
              placeholder="e.g. Alex, Thabo, Lucas..."
              value={localSender}
              onChange={(e) => setLocalSender(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none text-sm font-medium transition-all"
            />
          </div>

          {/* WhatsApp Number Field */}
          <div className="bg-emerald-50/70 p-3.5 rounded-2xl border border-emerald-200/80">
            <label className="block text-xs font-bold uppercase tracking-wider text-emerald-800 mb-1 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 text-emerald-600" />
              <span>Your WhatsApp Number (With Country Code)</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-emerald-600">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                placeholder="e.g. 0848248737 or +27 84 824 8737"
                value={localWhatsapp}
                onChange={(e) => setLocalWhatsapp(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-white rounded-xl border border-emerald-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none text-sm font-semibold text-emerald-950 transition-all placeholder:text-gray-400 placeholder:font-normal"
              />
            </div>
            <p className="text-[11px] text-emerald-700 mt-1.5">
              💡 <strong>Default:</strong> <span className="font-mono font-bold">0848248737</span> (auto-formatted to South African international <span className="font-mono font-bold">+27 84 824 8737</span>). When she taps "Text Me The Plan!", WhatsApp opens your chat directly!
            </p>
          </div>

          {/* The Question */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              The Question Text
            </label>
            <input
              type="text"
              placeholder="Will you go on a date with me?"
              value={localQuestion}
              onChange={(e) => setLocalQuestion(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none text-sm font-medium transition-all"
            />
          </div>
        </div>

        {/* Shareable Link Box */}
        <div className="bg-pink-50/70 rounded-2xl p-3.5 border border-pink-200/80 mb-5">
          <div className="flex items-center justify-between text-xs font-semibold text-pink-700 mb-1">
            <span className="flex items-center gap-1">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Shareable Customized Link</span>
            </span>
          </div>
          <p className="text-[11px] text-gray-500 mb-2 truncate font-mono bg-white/70 p-1.5 rounded-lg border border-pink-100">
            {generateShareUrl()}
          </p>
          <button
            onClick={handleCopyLink}
            className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-pink-100/60 text-pink-700 text-xs font-bold border border-pink-300 flex items-center justify-center gap-1.5 transition-colors active:scale-98 shadow-sm cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Copied Shareable Link!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-pink-600" />
                <span>Copy Personalized Link to Send Her</span>
              </>
            )}
          </button>
        </div>

        {/* Modal Buttons */}
        <div className="flex gap-2.5">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white text-sm font-bold shadow-md transition-colors cursor-pointer"
          >
            Save & Update
          </button>
        </div>
      </div>
    </div>
  );
};
