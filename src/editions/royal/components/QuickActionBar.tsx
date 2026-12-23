import React from 'react';
import { CalendarHeart, MessageCircle, Volume2, VolumeX } from 'lucide-react';

export const QuickActionBar: React.FC<{ audioPlaying: boolean; onToggleAudio: () => void }> = ({
  audioPlaying,
  onToggleAudio,
}) => (
  <nav
    aria-label="Quick invitation actions"
    className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 rounded-full border border-gold-400/40 bg-[#18060d]/88 p-1.5 shadow-[0_14px_38px_rgba(0,0,0,0.68)] backdrop-blur-md"
    style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
  >
    <button
      type="button"
      onClick={onToggleAudio}
      aria-label={audioPlaying ? 'Mute music' : 'Play music'}
      aria-pressed={audioPlaying}
      className={`inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-colors ${
        audioPlaying ? 'bg-gold-400/18 text-gold-200' : 'text-ivory-300 hover:text-gold-200'
      }`}
    >
      {audioPlaying ? <Volume2 className="h-3.5 w-3.5 shrink-0" /> : <VolumeX className="h-3.5 w-3.5 shrink-0" />}
      <span>{audioPlaying ? 'Sound On' : 'Music'}</span>
    </button>
    <span className="h-5 w-px bg-gold-400/22" aria-hidden="true" />
    <a href="#date-reveal" className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-medium text-ivory-100 hover:bg-gold-400/15 hover:text-gold-200">
      <CalendarHeart className="h-3.5 w-3.5 shrink-0 text-gold-300" />
      <span>Date</span>
    </a>
    <a href="#rsvp" className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-b from-[#ebd091] to-[#c4923e] px-4 text-xs font-semibold text-[#1a060c] shadow-sm">
      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
      <span>RSVP</span>
    </a>
  </nav>
);
