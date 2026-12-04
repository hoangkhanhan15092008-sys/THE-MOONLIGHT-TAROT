import React, { useState } from 'react';
import { ChevronDown, ChevronUp, PlusCircle, Trash2 } from 'lucide-react';
import { SavedReading } from '../types/tarot';
import { formatVietnameseDateTime } from '../utils/storage';
import { getCardById, getCardReadingDetail } from '../utils/tarotEngine';
import { TarotArtwork } from './TarotArtwork';

interface HistoryViewProps {
  history: SavedReading[];
  onDeleteEntry: (id: string) => void;
  onClearAll: () => void;
  onStartNewReading: () => void;
}

export const HistoryView: React.FC<HistoryViewProps> = ({
  history,
  onDeleteEntry,
  onClearAll,
  onStartNewReading
}) => {
  const [expandedId, setExpandedId] = useState<string | null>(history[0]?.id ?? null);
  const [confirmClear, setConfirmClear] = useState(false);

  return (
    <section className="mx-auto max-w-5xl px-5 py-10 sm:px-8 lg:py-14">
      <div className="flex flex-col gap-4 border-b border-[#D8BD83]/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#B8A5D6] uppercase">
            Nhật ký tâm hồn
          </p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#F5F0EA] sm:text-4xl">
            Lịch sử trải bài
          </h2>
          <p className="mt-2 text-sm text-[#F5F0EA]/75">
            Toàn bộ trải bài đã lưu được giữ riêng tư ngay trong trình duyệt của bạn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStartNewReading}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D8BD83] px-4 py-2.5 text-xs font-semibold text-[#0B0914] transition-colors hover:bg-[#E5CE9A] whitespace-nowrap shrink-0"
          >
            <PlusCircle className="h-4 w-4" aria-hidden="true" />
            <span>Trải bài mới</span>
          </button>

          {history.length > 0 && !confirmClear && (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/30 px-4 py-2.5 text-xs font-medium text-[#F5F0EA]/80 transition-colors hover:border-rose-400/60 hover:text-rose-200 whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Xóa toàn bộ lịch sử</span>
            </button>
          )}

          {confirmClear && (
            <div className="flex items-center gap-2 rounded-lg border border-rose-400/40 bg-[#171329] px-3 py-1.5">
              <span className="text-xs text-[#F5F0EA]/85">Xác nhận xóa tất cả?</span>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                }}
                className="rounded bg-rose-500/80 px-2.5 py-1 text-xs font-medium text-white hover:bg-rose-500"
              >
                Xóa
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="rounded px-2 py-1 text-xs text-[#F5F0EA]/70 hover:text-[#F5F0EA]"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {history.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-[#D8BD83]/25 bg-[#171329]/60 p-10 text-center">
          <h3 className="font-[family-name:var(--font-display)] text-2xl font-medium text-[#F5F0EA]">
            Chưa có trải bài nào được lưu
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#F5F0EA]/70">
            Khi bạn hoàn thành một trải bài và nhấn Lưu kết quả, thông điệp cùng các lá bài
            sẽ xuất hiện tại đây để bạn chiêm nghiệm lại bất cứ lúc nào.
          </p>
          <button
            type="button"
            onClick={onStartNewReading}
            className="mt-6 rounded-lg border border-[#D8BD83] bg-[#D8BD83] px-6 py-2.5 text-sm font-semibold text-[#0B0914] hover:bg-[#E5CE9A]"
          >
            Bắt đầu trải bài đầu tiên
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-5">
          {history.map((entry) => {
            const isExpanded = expandedId === entry.id;
            const timeLabel = formatVietnameseDateTime(entry.createdAt);

            return (
              <article
                key={entry.id}
                className="overflow-hidden rounded-2xl border border-[#D8BD83]/30 bg-[#171329]/80 transition-colors"
              >
                <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8A5D6]">
                      <span className="tabular-nums">{timeLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{entry.topicLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#D8BD83]">{entry.spreadLabel}</span>
                    </div>

                    <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F5F0EA]">
                      {entry.question.trim()
                        ? `“${entry.question.trim()}”`
                        : `Trải bài ${entry.topicLabel}`}
                    </h3>

                    <p className="mt-2 text-xs text-[#F5F0EA]/75">
                      Các lá đã rút:{' '}
                      {entry.drawnCards
                        .map((d) => {
                          const c = getCardById(d.cardId);
                          return `${c.nameEn} (${d.isReversed ? 'Ngược' : 'Xuôi'})`;
                        })
                        .join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BD83]/40 bg-[#0B0914]/60 px-4 py-2 text-xs font-medium text-[#D8BD83] hover:bg-[#D8BD83]/15"
                    >
                      <span>{isExpanded ? 'Thu gọn' : 'Xem giải nghĩa'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={`Xóa trải bài ${entry.topicLabel} lúc ${timeLabel}`}
                      className="rounded-lg border border-[#D8BD83]/25 p-2 text-[#F5F0EA]/65 transition-colors hover:border-rose-400/60 hover:text-rose-200"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="border-t border-[#D8BD83]/20 bg-[#0B0914]/50 p-5 sm:p-6">
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      {entry.drawnCards.map((drawn) => {
                        const card = getCardById(drawn.cardId);
                        const detail = getCardReadingDetail(
                          drawn,
                          entry.topicId,
                          entry.question
                        );
                        return (
                          <div
                            key={`${entry.id}-${drawn.positionIndex}`}
                            className="flex gap-4 rounded-xl border border-[#D8BD83]/20 bg-[#171329]/75 p-4"
                          >
                            <div className="w-20 shrink-0">
                              <div
                                className={`aspect-[5/6] overflow-hidden rounded-lg border border-[#D8BD83]/40 ${
                                  drawn.isReversed ? 'rotate-180' : ''
                                }`}
                              >
                                <TarotArtwork cardId={card.id} />
                              </div>
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-[11px] font-medium text-[#B8A5D6]">
                                {drawn.positionTitle} · {detail.statusLabel}
                              </p>
                              <h4 className="mt-0.5 font-[family-name:var(--font-crest)] text-sm font-semibold text-[#D8BD83]">
                                {card.roman}. {card.nameEn} ({card.nameVi})
                              </h4>
                              <p className="mt-2 text-xs leading-relaxed text-[#F5F0EA]/80">
                                {detail.topicInterpretation}
                              </p>
                              <p className="mt-2 text-xs italic text-[#D8BD83]/90">
                                Lời khuyên: {detail.advice}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6 space-y-3 border-t border-[#D8BD83]/20 pt-5 text-sm leading-relaxed text-[#F5F0EA]/85">
                      <h4 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#D8BD83]">
                        Tổng kết trải bài
                      </h4>
                      <p>
                        <strong className="text-[#F5F0EA]">Năng lượng chung:</strong>{' '}
                        {entry.synthesis.generalEnergy}
                      </p>
                      <p>
                        <strong className="text-[#F5F0EA]">Liên kết giữa các lá:</strong>{' '}
                        {entry.synthesis.cardConnections}
                      </p>
                      <p>
                        <strong className="text-[#F5F0EA]">Thuận lợi:</strong>{' '}
                        {entry.synthesis.opportunities}
                      </p>
                      <p>
                        <strong className="text-[#F5F0EA]">Thử thách cần chú ý:</strong>{' '}
                        {entry.synthesis.challenges}
                      </p>
                      <p>
                        <strong className="text-[#F5F0EA]">Lời khuyên quan trọng:</strong>{' '}
                        {entry.synthesis.keyAdvice}
                      </p>
                      <p className="italic text-[#B8A5D6]">
                        {entry.synthesis.closingMessage}
                      </p>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
