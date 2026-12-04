import React from 'react';
import { getCardById } from '../utils/tarotEngine';
import { TarotArtwork } from './TarotArtwork';

interface TarotCardViewProps {
  cardId: number;
  isRevealed: boolean;
  isReversed: boolean;
  isSelected?: boolean;
  positionLabel?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  ariaLabel?: string;
}

const CARD_BACK_URL = '/src/assets/images/card_back_celestial_1796351033890.jpg';

export const TarotCardView: React.FC<TarotCardViewProps> = ({
  cardId,
  isRevealed,
  isReversed,
  isSelected = false,
  positionLabel,
  size = 'md',
  onClick,
  ariaLabel
}) => {
  const card = getCardById(cardId);

  const sizeClasses = {
    sm: 'w-28 h-44 sm:w-32 sm:h-52',
    md: 'w-40 h-64 sm:w-44 sm:h-72',
    lg: 'w-48 h-76 sm:w-56 sm:h-88'
  }[size];

  const defaultAria = isRevealed
    ? `${card.roman}. ${card.nameEn} - ${card.nameVi} (${isReversed ? 'Bài ngược' : 'Bài xuôi'})${positionLabel ? `, vị trí ${positionLabel}` : ''}`
    : `Lá bài đang úp${positionLabel ? ` tại vị trí ${positionLabel}` : ''}, nhấn để lật`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel ?? defaultAria}
      aria-pressed={isSelected}
      className={`tarot-perspective group relative block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD83] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0914] rounded-xl transition-transform duration-200 hover:-translate-y-1.5 ${sizeClasses}`}
    >
      <div className={`tarot-flip-inner rounded-xl ${isRevealed ? 'is-flipped' : ''}`}>
        {/* Mặt úp lá bài */}
        <div
          className={`tarot-face overflow-hidden rounded-xl border bg-[#171329] shadow-[0_10px_28px_rgba(0,0,0,0.65)] transition-all duration-200 ${
            isSelected
              ? 'border-[#D8BD83] shadow-[0_0_24px_rgba(216,189,131,0.35)]'
              : 'border-[#D8BD83]/45 group-hover:border-[#D8BD83] group-hover:shadow-[0_10px_28px_rgba(216,189,131,0.22)]'
          }`}
        >
          {/* Fallback SVG pattern + generated card back */}
          <div className="absolute inset-0 flex items-center justify-center bg-[#171329]">
            <svg viewBox="0 0 120 180" className="h-full w-full opacity-55" fill="none" aria-hidden="true">
              <rect x="8" y="8" width="104" height="164" rx="6" stroke="#D8BD83" strokeWidth="1" />
              <circle cx="60" cy="90" r="24" stroke="#D8BD83" strokeWidth="1" />
              <path d="M60 54 L65 85 L96 90 L65 95 L60 126 L55 95 L24 90 L55 85 Z" stroke="#D8BD83" strokeWidth="0.9" />
            </svg>
          </div>
          <img
            src={CARD_BACK_URL}
            alt="Mặt sau lá bài Tarot The Moonlight"
            referrerPolicy="no-referrer"
            className="relative z-10 h-full w-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#0B0914]/90 via-[#0B0914]/50 to-transparent px-2.5 pb-2.5 pt-6 text-center">
            <span className="block text-[11px] font-medium tracking-wider text-[#D8BD83]">
              {positionLabel ?? 'Chạm để lật'}
            </span>
          </div>
        </div>

        {/* Mặt ngửa lá bài */}
        <div
          className={`tarot-face tarot-face-front flex flex-col overflow-hidden rounded-xl border bg-[#171329] shadow-[0_12px_32px_rgba(0,0,0,0.75)] transition-all duration-200 ${
            isSelected
              ? 'border-[#D8BD83] ring-1 ring-[#D8BD83]/60 shadow-[0_0_28px_rgba(216,189,131,0.28)]'
              : 'border-[#D8BD83]/60 group-hover:border-[#D8BD83]'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#D8BD83]/25 bg-[#0B0914]/70 px-2.5 py-1.5">
            <span className="font-[family-name:var(--font-crest)] text-[11px] tracking-widest text-[#D8BD83]">
              {card.roman}
            </span>
            <span className="text-[10px] font-medium text-[#B8A5D6]">
              {isReversed ? 'Ngược · 180°' : 'Xuôi'}
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden p-1.5">
            <div
              className={`h-full w-full transition-transform duration-500 ${
                isReversed ? 'rotate-180' : ''
              }`}
            >
              <TarotArtwork cardId={card.id} />
            </div>
          </div>

          <div className="border-t border-[#D8BD83]/25 bg-[#0B0914]/85 px-2 py-2 text-center">
            <p className="truncate font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wide text-[#F5F0EA]">
              {card.nameEn}
            </p>
            <p className="truncate text-[11px] text-[#D8BD83]">{card.nameVi}</p>
          </div>
        </div>
      </div>
    </button>
  );
};
