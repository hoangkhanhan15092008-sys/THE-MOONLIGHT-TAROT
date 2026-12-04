import React, { useMemo, useState } from 'react';
import { RotateCw, Search, X } from 'lucide-react';
import { MAJOR_ARCANA_CARDS } from '../data/tarotCards';
import { TarotCardData, TarotElement } from '../types/tarot';
import { TarotArtwork } from './TarotArtwork';

const ELEMENT_FILTERS: Array<'Tất cả' | TarotElement> = ['Tất cả', 'Lửa', 'Nước', 'Khí', 'Đất'];

export const DeckGallery: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedElement, setSelectedElement] = useState<'Tất cả' | TarotElement>('Tất cả');
  const [activeCard, setActiveCard] = useState<TarotCardData | null>(null);
  const [previewReversed, setPreviewReversed] = useState(false);

  const filteredCards = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MAJOR_ARCANA_CARDS.filter((card) => {
      const matchesElement = selectedElement === 'Tất cả' || card.element === selectedElement;
      if (!matchesElement) return false;
      if (!query) return true;
      return (
        card.nameEn.toLowerCase().includes(query) ||
        card.nameVi.toLowerCase().includes(query) ||
        card.roman.toLowerCase().includes(query) ||
        card.keywords.some((kw) => kw.toLowerCase().includes(query))
      );
    });
  }, [searchQuery, selectedElement]);

  const openCardModal = (card: TarotCardData) => {
    setActiveCard(card);
    setPreviewReversed(false);
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="border-b border-[#D8BD83]/20 pb-8">
        <p className="text-xs font-medium tracking-[0.2em] text-[#B8A5D6] uppercase">
          Thư viện Ẩn Chính
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#F5F0EA] sm:text-4xl">
          Bộ bài 22 lá Major Arcana
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#F5F0EA]/75 sm:text-base">
          Khám phá biểu tượng, nguyên tố chiêm tinh và tầng ý nghĩa chi tiết của từng lá bài từ
          0. The Fool đến XXI. The World.
        </p>

        {/* Search & Elemental Filters */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D8BD83]/70"
              aria-hidden="true"
            />
            <label htmlFor="deck-search" className="sr-only">
              Tìm kiếm lá bài Tarot
            </label>
            <input
              id="deck-search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên lá bài hoặc từ khóa..."
              className="w-full rounded-lg border border-[#D8BD83]/30 bg-[#171329]/80 py-2.5 pl-10 pr-4 text-sm text-[#F5F0EA] placeholder:text-[#F5F0EA]/40 focus:border-[#D8BD83] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#D8BD83]/20 bg-[#171329]/70 p-1">
            {ELEMENT_FILTERS.map((el) => {
              const active = selectedElement === el;
              return (
                <button
                  key={el}
                  type="button"
                  onClick={() => setSelectedElement(el)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D8BD83] text-[#0B0914]'
                      : 'text-[#F5F0EA]/75 hover:text-[#F5F0EA]'
                  }`}
                >
                  {el}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      {filteredCards.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base text-[#F5F0EA]/75">
            Không tìm thấy lá bài phù hợp với từ khóa "{searchQuery}".
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedElement('Tất cả');
            }}
            className="mt-4 rounded-lg border border-[#D8BD83]/40 px-4 py-2 text-xs font-medium text-[#D8BD83] hover:bg-[#D8BD83]/10"
          >
            Hiển thị lại toàn bộ 22 lá
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredCards.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => openCardModal(card)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#D8BD83]/30 bg-[#171329]/85 text-left transition-all duration-200 hover:-translate-y-1.5 hover:border-[#D8BD83] hover:shadow-[0_12px_32px_rgba(216,189,131,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD83]"
            >
              <div className="flex items-center justify-between border-b border-[#D8BD83]/20 bg-[#0B0914]/60 px-3 py-1.5 text-[11px]">
                <span className="font-[family-name:var(--font-crest)] tracking-widest text-[#D8BD83]">
                  {card.roman}
                </span>
                <span className="text-[#B8A5D6]">{card.element}</span>
              </div>

              <div className="aspect-[5/6] w-full p-2">
                <TarotArtwork cardId={card.id} />
              </div>

              <div className="border-t border-[#D8BD83]/20 bg-[#0B0914]/70 px-3 py-2.5">
                <p className="truncate font-[family-name:var(--font-crest)] text-xs font-semibold text-[#F5F0EA] group-hover:text-[#D8BD83]">
                  {card.nameEn}
                </p>
                <p className="mt-0.5 truncate text-xs text-[#F5F0EA]/70">{card.nameVi}</p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {activeCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-card-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0914]/85 p-4 backdrop-blur-sm"
          onClick={() => setActiveCard(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#D8BD83]/45 bg-[#171329] p-6 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCard(null)}
              aria-label="Đóng chi tiết lá bài"
              className="absolute right-4 top-4 rounded-lg border border-[#D8BD83]/30 p-2 text-[#F5F0EA]/80 transition-colors hover:border-[#D8BD83] hover:text-[#D8BD83]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
              <div className="flex flex-col items-center md:col-span-4">
                <div className="w-48 overflow-hidden rounded-xl border border-[#D8BD83]/50 bg-[#0B0914] p-2 shadow-lg">
                  <div
                    className={`aspect-[5/6] transition-transform duration-500 ${
                      previewReversed ? 'rotate-180' : ''
                    }`}
                  >
                    <TarotArtwork cardId={activeCard.id} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPreviewReversed((prev) => !prev)}
                  className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/40 bg-[#0B0914]/70 px-4 py-2 text-xs font-medium text-[#D8BD83] transition-colors hover:bg-[#D8BD83]/15"
                >
                  <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{previewReversed ? 'Xem chiều Xuôi' : 'Xoay 180° (Bài Ngược)'}</span>
                </button>
              </div>

              <div className="md:col-span-8">
                <p className="text-xs tracking-wider text-[#B8A5D6]">
                  Lá {activeCard.roman} · Nguyên tố {activeCard.element} · {activeCard.astrology}
                </p>
                <h3
                  id="modal-card-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F5F0EA] sm:text-3xl"
                >
                  {activeCard.nameEn} — {activeCard.nameVi}
                </h3>
                <p className="mt-1.5 text-xs text-[#F5F0EA]/65">
                  Biểu tượng: {activeCard.symbol}
                </p>

                <p className="mt-3 text-xs font-medium text-[#D8BD83]">
                  {(previewReversed ? activeCard.keywordsReversed : activeCard.keywords).join(' · ')}
                </p>

                <div className="mt-5 space-y-4 border-t border-[#D8BD83]/20 pt-4 text-sm leading-relaxed text-[#F5F0EA]/85">
                  <div>
                    <h4 className="font-semibold text-[#D8BD83]">
                      {previewReversed ? 'Ý nghĩa Ngược (Reversed)' : 'Ý nghĩa Xuôi (Upright)'}
                    </h4>
                    <p className="mt-1">
                      {previewReversed ? activeCard.reversedMeaning : activeCard.uprightMeaning}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-[#B8A5D6] uppercase">
                        Tình yêu & Quan hệ
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F0EA]/80">
                        {previewReversed
                          ? activeCard.loveMeaning.reversed
                          : activeCard.loveMeaning.upright}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-[#B8A5D6] uppercase">
                        Công việc & Học tập
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F0EA]/80">
                        {previewReversed
                          ? activeCard.careerMeaning.reversed
                          : activeCard.careerMeaning.upright}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-[#B8A5D6] uppercase">
                        Tài chính & Tiền bạc
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F0EA]/80">
                        {previewReversed
                          ? activeCard.financeMeaning.reversed
                          : activeCard.financeMeaning.upright}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-[#B8A5D6] uppercase">
                        Chữa lành & Tổng quan
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#F5F0EA]/80">
                        {previewReversed
                          ? activeCard.healingMeaning.reversed
                          : activeCard.healingMeaning.upright}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-[#D8BD83]/20 pt-3">
                    <h4 className="text-xs font-semibold tracking-wider text-[#D8BD83] uppercase">
                      Lời khuyên dành cho bạn
                    </h4>
                    <p className="mt-1 italic text-[#F5F0EA]">
                      “{previewReversed ? activeCard.advice.reversed : activeCard.advice.upright}”
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
