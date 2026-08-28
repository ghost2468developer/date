import React, { useState } from 'react';
import { Sparkles, Copy, Check, X, ExternalLink } from 'lucide-react';
import { playPopSound } from '../utils/audio';

interface PersonalizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  crushName: string;
  senderName: string;
  questionText: string;
  onUpdate: (data: { crushName: string; senderName: string; questionText: string }) => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({
  isOpen,
  onClose,
  crushName,
  senderName,
  questionText,
  onUpdate,
}) => {
  const [localCrush, setLocalCrush] = useState(crushName);
  const [localSender, setLocalSender] = useState(senderName);
  const [localQuestion, setLocalQuestion] = useState(questionText);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!isOpen) return null;

  const generateShareUrl = () => {
    const url = new URL(window.location.href);
    if (localCrush.trim()) url.searchParams.set('to', localCrush.trim());
    else url.searchParams.delete('to');

    if (localSender.trim()) url.searchParams.set('from', localSender.trim());
    else url.searchParams.delete('from');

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-7 shadow-2xl border-2 border-pink-200 animate-in zoom-in-95 duration-200 text-left">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-xl bg-pink-100 flex items-center justify-center text-pink-600">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-fredoka font-bold text-lg text-gray-800">
              Personalize This Page 💌
            </h3>
            <p className="text-xs text-gray-500">
              Customize names before sending the link to your crush
            </p>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Her Name / Nickname
            </label>
            <input
              type="text"
              placeholder="e.g. Maya, Emma, Cutie..."
              value={localCrush}
              onChange={(e) => setLocalCrush(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none text-sm font-medium transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              Your Name
            </label>
            <input
              type="text"
              placeholder="e.g. Alex, Lucas..."
              value={localSender}
              onChange={(e) => setLocalSender(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none text-sm font-medium transition-all"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">
              The Question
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
        <div className="bg-pink-50/70 rounded-2xl p-3.5 border border-pink-200/80 mb-6">
          <div className="flex items-center justify-between text-xs font-semibold text-pink-700 mb-1.5">
            <span className="flex items-center gap-1">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Shareable Secret Link</span>
            </span>
          </div>
          <p className="text-[11px] text-gray-500 mb-2 truncate">
            {generateShareUrl()}
          </p>
          <button
            onClick={handleCopyLink}
            className="w-full py-2 px-3 rounded-xl bg-white hover:bg-pink-100/60 text-pink-700 text-xs font-semibold border border-pink-300 flex items-center justify-center gap-1.5 transition-colors active:scale-98 shadow-sm cursor-pointer"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Copied to Clipboard!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Personalized Link</span>
              </>
            )}
          </button>
        </div>

        {/* Modal Buttons */}
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 py-2.5 rounded-xl bg-pink-500 hover:bg-pink-600 text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};
