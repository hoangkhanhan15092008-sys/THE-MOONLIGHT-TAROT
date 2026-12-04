import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  Copy,
  Eye,
  Home,
  Music,
  RotateCcw,
  Share2,
  Shuffle,
  Sparkles,
  Volume2,
  VolumeX
} from 'lucide-react';
import { MAJOR_ARCANA_CARDS } from '../data/tarotCards';
import {
  DrawnCard,
  SavedReading,
  SpreadType,
  TarotCardData,
  ThreeCardVariant,
  TopicId
} from '../types/tarot';
import { soundEngine } from '../utils/soundEngine';
import { formatVietnameseDateTime } from '../utils/storage';
import {
  SPREAD_LABELS,
  TOPIC_OPTIONS,
  EXAMPLE_QUESTIONS,
  drawRandomRemaining,
  formatReadingForShare,
  generateReadingSynthesis,
  getCardById,
  getCardReadingDetail,
  getSpreadPositions,
  getTopicLabel,
  pickCardIntoSpread,
  shuffleDeck
} from '../utils/tarotEngine';
import { TarotArtwork } from './TarotArtwork';
import { TarotCardView } from './TarotCardView';

interface ReadingStudioProps {
  musicEnabled: boolean;
  onToggleMusic: () => void;
  sfxEnabled: boolean;
  onToggleSfx: () => void;
  onSaveReading: (reading: SavedReading) => void;
  onGoHome: () => void;
}

type StudioStage = 'setup' | 'draw' | 'reveal';

const CARD_BACK_URL = '/src/assets/images/card_back_celestial_1796351033890.jpg';

export const ReadingStudio: React.FC<ReadingStudioProps> = ({
  musicEnabled,
  onToggleMusic,
  sfxEnabled,
  onToggleSfx,
  onSaveReading,
  onGoHome
}) => {
  const [stage, setStage] = useState<StudioStage>('setup');
  const [topicId, setTopicId] = useState<TopicId>('overview');
  const [customQuestion, setCustomQuestion] = useState('');
  const [spreadType, setSpreadType] = useState<SpreadType>('three-card');
  const [threeCardVariant, setThreeCardVariant] = useState<ThreeCardVariant>('timeline');
  const [allowReversed, setAllowReversed] = useState<boolean>(true);

  const [deckOrder, setDeckOrder] = useState<TarotCardData[]>(() =>
    shuffleDeck(MAJOR_ARCANA_CARDS)
  );
  const [isShuffling, setIsShuffling] = useState(false);
  const [shuffleCount, setShuffleCount] = useState(0);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [activeCardIndex, setActiveCardIndex] = useState<number>(0);

  const [readingTimestamp, setReadingTimestamp] = useState<string>(() =>
    new Date().toISOString()
  );
  const [readingId, setReadingId] = useState<string>(() => `reading-${Date.now()}`);
  const [isSaved, setIsSaved] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'shared'>('idle');

  const positions = useMemo(
    () => getSpreadPositions(spreadType, threeCardVariant),
    [spreadType, threeCardVariant]
  );

  const allRevealed =
    drawnCards.length === positions.length && drawnCards.every((c) => c.isRevealed);

  const synthesis = useMemo(() => {
    if (!allRevealed) return null;
    return generateReadingSynthesis(drawnCards, topicId, spreadType, customQuestion);
  }, [allRevealed, drawnCards, topicId, spreadType, customQuestion]);

  const activeDrawn = drawnCards[activeCardIndex] ?? null;
  const activeCardData = activeDrawn ? getCardById(activeDrawn.cardId) : null;
  const activeDetail =
    activeDrawn && activeDrawn.isRevealed
      ? getCardReadingDetail(activeDrawn, topicId, customQuestion)
      : null;

  const handleProceedToDraw = () => {
    setDeckOrder(shuffleDeck(MAJOR_ARCANA_CARDS));
    setDrawnCards([]);
    setActiveCardIndex(0);
    setIsSaved(false);
    setCopyStatus('idle');
    setStage('draw');
  };

  const handleShuffleDeck = () => {
    if (isShuffling) return;
    soundEngine.playShuffleSound(sfxEnabled);
    setIsShuffling(true);
    setShuffleCount((prev) => prev + 1);
    window.setTimeout(() => {
      setDeckOrder((prev) => shuffleDeck(prev));
      setIsShuffling(false);
    }, 520);
  };

  const handlePickCard = (cardId: number) => {
    if (isShuffling) return;
    if (drawnCards.some((d) => d.cardId === cardId)) return;
    if (drawnCards.length >= positions.length) return;

    soundEngine.playFlipSound(sfxEnabled);
    setDrawnCards((prev) => pickCardIntoSpread(prev, cardId, positions, allowReversed));
  };

  const handleRandomDraw = () => {
    if (drawnCards.length >= positions.length) return;
    soundEngine.playShuffleSound(sfxEnabled);
    setDrawnCards((prev) =>
      drawRandomRemaining(deckOrder, prev, positions, allowReversed)
    );
  };

  const handleResetDraw = () => {
    setDrawnCards([]);
    setDeckOrder(shuffleDeck(MAJOR_ARCANA_CARDS));
  };

  const handleStartReveal = () => {
    if (drawnCards.length !== positions.length) return;
    setReadingTimestamp(new Date().toISOString());
    setReadingId(`reading-${Date.now()}`);
    setActiveCardIndex(0);
    setIsSaved(false);
    setCopyStatus('idle');
    setStage('reveal');
  };

  const handleFlipCard = (index: number) => {
    const target = drawnCards[index];
    if (!target) return;

    if (!target.isRevealed) {
      soundEngine.playFlipSound(sfxEnabled);
      setDrawnCards((prev) =>
        prev.map((item, idx) => (idx === index ? { ...item, isRevealed: true } : item))
      );
    }
    setActiveCardIndex(index);
  };

  const handleFlipAll = () => {
    soundEngine.playFlipSound(sfxEnabled);
    setDrawnCards((prev) => prev.map((item) => ({ ...item, isRevealed: true })));
  };

  const handleSaveCurrentReading = () => {
    if (!synthesis) return;
    const entry: SavedReading = {
      id: readingId,
      createdAt: readingTimestamp,
      topicId,
      topicLabel: getTopicLabel(topicId),
      question: customQuestion.trim(),
      spreadType,
      spreadLabel: SPREAD_LABELS[spreadType],
      threeCardVariant: spreadType === 'three-card' ? threeCardVariant : undefined,
      allowReversed,
      drawnCards,
      synthesis
    };
    onSaveReading(entry);
    setIsSaved(true);
  };

  const writeTextToClipboard = async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const getShareableText = () => {
    if (!synthesis) return '';
    return formatReadingForShare({
      topicLabel: getTopicLabel(topicId),
      spreadLabel: SPREAD_LABELS[spreadType],
      question: customQuestion,
      createdAtLabel: formatVietnameseDateTime(readingTimestamp),
      drawnCards,
      synthesis
    });
  };

  const handleCopySummary = async () => {
    const text = getShareableText();
    if (!text) return;
    const ok = await writeTextToClipboard(text);
    if (ok) {
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    }
  };

  const handleShareResult = async () => {
    const text = getShareableText();
    if (!text) return;

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'THE MOONLIGHT TAROT — Kết quả trải bài',
          text
        });
        setCopyStatus('shared');
        window.setTimeout(() => setCopyStatus('idle'), 2600);
        return;
      } catch {
        // Fallback to clipboard if user cancels native share or unsupported
      }
    }

    const ok = await writeTextToClipboard(text);
    if (ok) {
      setCopyStatus('shared');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    }
  };

  const handleNewReading = () => {
    setStage('setup');
    setDrawnCards([]);
    setActiveCardIndex(0);
    setIsSaved(false);
    setCopyStatus('idle');
    setDeckOrder(shuffleDeck(MAJOR_ARCANA_CARDS));
  };

  const renderSpreadCards = () => {
    if (spreadType === 'celtic-cross') {
      const byPos = (posIdx: number) => drawnCards[posIdx];
      const renderSlot = (posIdx: number, extraClass = '') => {
        const drawn = byPos(posIdx);
        if (!drawn) return null;
        return (
          <div key={drawn.positionIndex} className={`flex flex-col items-center ${extraClass}`}>
            <TarotCardView
              cardId={drawn.cardId}
              isRevealed={drawn.isRevealed}
              isReversed={drawn.isReversed}
              isSelected={activeCardIndex === posIdx}
              positionLabel={drawn.positionTitle}
              size="sm"
              onClick={() => handleFlipCard(posIdx)}
            />
            <span className="mt-2 max-w-[140px] text-center text-[11px] font-medium text-[#D8BD83]/90">
              {drawn.positionTitle}
            </span>
          </div>
        );
      };

      return (
        <div>
          {/* Spatial Celtic Cross on wide screens, tidy grid on mobile/tablet */}
          <div className="grid grid-cols-2 justify-items-center gap-5 sm:grid-cols-3 lg:hidden">
            {drawnCards.map((_, idx) => renderSlot(idx))}
          </div>

          <div className="hidden lg:grid lg:grid-cols-12 lg:items-center lg:gap-6">
            {/* Cross section (8 cols) */}
            <div className="lg:col-span-8 grid grid-cols-3 items-center justify-items-center gap-4 rounded-2xl border border-[#D8BD83]/20 bg-[#171329]/45 p-6">
              <div />
              {renderSlot(4)}
              <div />

              {renderSlot(3)}
              <div className="flex flex-col items-center gap-3">
                {renderSlot(0)}
                {renderSlot(1)}
              </div>
              {renderSlot(5)}

              <div />
              {renderSlot(2)}
              <div />
            </div>

            {/* Staff of 4 cards (4 cols) */}
            <div className="lg:col-span-4 grid grid-cols-2 justify-items-center gap-4 rounded-2xl border border-[#D8BD83]/20 bg-[#171329]/45 p-5">
              {renderSlot(9)}
              {renderSlot(8)}
              {renderSlot(7)}
              {renderSlot(6)}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        className={`flex flex-wrap items-start justify-center gap-6 sm:gap-8 ${
          spreadType === 'one-card' ? 'py-2' : ''
        }`}
      >
        {drawnCards.map((drawn, idx) => (
          <div key={drawn.positionIndex} className="flex flex-col items-center">
            <TarotCardView
              cardId={drawn.cardId}
              isRevealed={drawn.isRevealed}
              isReversed={drawn.isReversed}
              isSelected={activeCardIndex === idx}
              positionLabel={drawn.positionTitle}
              size={spreadType === 'one-card' ? 'lg' : 'md'}
              onClick={() => handleFlipCard(idx)}
            />
            <p className="mt-3 text-center text-xs font-medium text-[#D8BD83]">
              {drawn.positionTitle}
            </p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section
      className="mx-auto max-w-6xl px-5 py-8 sm:px-8 lg:py-12"
      data-reading-stage={stage}
    >
      {/* Top Studio Stepper Header */}
      <div className="flex flex-col gap-3 border-b border-[#D8BD83]/20 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.2em] text-[#B8A5D6] uppercase">
            Phòng trải bài ánh trăng
          </p>
          <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#F5F0EA]">
            {stage === 'setup' && 'Thiết lập ý định & kiểu trải bài'}
            {stage === 'draw' && 'Xào bài và lắng nghe trực giác chọn lá'}
            {stage === 'reveal' && 'Lật mở thông điệp từ vũ trụ'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-3 text-xs text-[#F5F0EA]/70">
            <span className={stage === 'setup' ? 'font-semibold text-[#D8BD83]' : ''}>
              01. Chủ đề
            </span>
            <span aria-hidden="true">·</span>
            <span className={stage === 'draw' ? 'font-semibold text-[#D8BD83]' : ''}>
              02. Rút bài
            </span>
            <span aria-hidden="true">·</span>
            <span className={stage === 'reveal' ? 'font-semibold text-[#D8BD83]' : ''}>
              03. Giải nghĩa
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-[#D8BD83]/25 bg-[#171329]/80 px-2 py-1">
            <button
              type="button"
              onClick={onToggleMusic}
              aria-pressed={musicEnabled}
              aria-label={musicEnabled ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
              className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                musicEnabled
                  ? 'bg-[#D8BD83] text-[#0B0914]'
                  : 'text-[#F5F0EA]/80 hover:text-[#D8BD83]'
              }`}
            >
              <Music className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{musicEnabled ? 'Nhạc: Bật' : 'Nhạc: Tắt'}</span>
            </button>
            <span className="h-3.5 w-px bg-[#D8BD83]/25" aria-hidden="true" />
            <button
              type="button"
              onClick={onToggleSfx}
              aria-pressed={sfxEnabled}
              aria-label={sfxEnabled ? 'Tắt âm thanh lật bài' : 'Bật âm thanh lật bài'}
              className={`inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                sfxEnabled
                  ? 'text-[#D8BD83] hover:bg-[#D8BD83]/10'
                  : 'text-[#F5F0EA]/55 hover:text-[#F5F0EA]'
              }`}
            >
              {sfxEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{sfxEnabled ? 'Tiếng lật: Bật' : 'Tiếng lật: Tắt'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* STAGE 1: SETUP */}
      {stage === 'setup' && (
        <div className="mt-8 space-y-10">
          {/* 1. Topics */}
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#D8BD83]">
              1. Chọn chủ đề trải bài
            </h3>
            <p className="mt-1 text-sm text-[#F5F0EA]/70">
              Nội dung giải nghĩa sẽ được điều chỉnh sâu sắc theo khía cạnh bạn quan tâm.
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {TOPIC_OPTIONS.map((topic) => {
                const selected = topicId === topic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => setTopicId(topic.id)}
                    aria-pressed={selected}
                    className={`rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD83] ${
                      selected
                        ? 'border-[#D8BD83] bg-[#1F1937] shadow-[0_8px_24px_rgba(216,189,131,0.16)]'
                        : 'border-[#D8BD83]/25 bg-[#171329]/70 hover:border-[#D8BD83]/60 hover:bg-[#171329]'
                    }`}
                  >
                    <p
                      className={`text-sm font-semibold ${
                        selected ? 'text-[#D8BD83]' : 'text-[#F5F0EA]'
                      }`}
                    >
                      {topic.label}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F5F0EA]/65">
                      {topic.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Personal Question */}
          <div className="border-t border-[#D8BD83]/20 pt-8">
            <label
              htmlFor="custom-question-input"
              className="block font-[family-name:var(--font-display)] text-xl font-semibold text-[#D8BD83]"
            >
              2. Nhập câu hỏi cá nhân (không bắt buộc)
            </label>
            <p className="mt-1 text-sm text-[#F5F0EA]/70">
              Viết điều bạn đang băn khoăn để tập trung năng lượng trước khi xào bài, hoặc chọn gợi ý bên dưới.
            </p>

            <input
              id="custom-question-input"
              type="text"
              value={customQuestion}
              onChange={(e) => setCustomQuestion(e.target.value)}
              placeholder="Ví dụ: Mình cần chú ý điều gì trong công việc tháng này?"
              className="mt-4 w-full rounded-xl border border-[#D8BD83]/35 bg-[#171329]/90 px-4 py-3.5 text-sm text-[#F5F0EA] placeholder:text-[#F5F0EA]/40 focus:border-[#D8BD83] focus:outline-none"
            />

            <div className="mt-3 flex flex-wrap gap-2">
              {EXAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => setCustomQuestion(q)}
                  className="rounded-lg border border-[#B8A5D6]/30 bg-[#171329]/60 px-3 py-1.5 text-xs text-[#B8A5D6] transition-colors hover:border-[#D8BD83]/60 hover:text-[#D8BD83]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Spread Type & Upright/Reversed Mode */}
          <div className="grid grid-cols-1 gap-8 border-t border-[#D8BD83]/20 pt-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#D8BD83]">
                3. Chọn kiểu trải bài
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setSpreadType('one-card')}
                  aria-pressed={spreadType === 'one-card'}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    spreadType === 'one-card'
                      ? 'border-[#D8BD83] bg-[#1F1937] shadow-[0_8px_24px_rgba(216,189,131,0.16)]'
                      : 'border-[#D8BD83]/25 bg-[#171329]/70 hover:border-[#D8BD83]/60'
                  }`}
                >
                  <p className="font-[family-name:var(--font-crest)] text-sm font-semibold text-[#D8BD83]">
                    ONE CARD · 1 LÁ
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0EA]/75">
                    Thông điệp hiện tại, năng lượng hôm nay và lời khuyên súc tích.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSpreadType('three-card')}
                  aria-pressed={spreadType === 'three-card'}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    spreadType === 'three-card'
                      ? 'border-[#D8BD83] bg-[#1F1937] shadow-[0_8px_24px_rgba(216,189,131,0.16)]'
                      : 'border-[#D8BD83]/25 bg-[#171329]/70 hover:border-[#D8BD83]/60'
                  }`}
                >
                  <p className="font-[family-name:var(--font-crest)] text-sm font-semibold text-[#D8BD83]">
                    THREE CARD · 3 LÁ
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0EA]/75">
                    Quá khứ · Hiện tại · Tương lai hoặc Tình huống · Thử thách · Lời khuyên.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setSpreadType('celtic-cross')}
                  aria-pressed={spreadType === 'celtic-cross'}
                  className={`rounded-xl border p-4 text-left transition-all ${
                    spreadType === 'celtic-cross'
                      ? 'border-[#D8BD83] bg-[#1F1937] shadow-[0_8px_24px_rgba(216,189,131,0.16)]'
                      : 'border-[#D8BD83]/25 bg-[#171329]/70 hover:border-[#D8BD83]/60'
                  }`}
                >
                  <p className="font-[family-name:var(--font-crest)] text-sm font-semibold text-[#D8BD83]">
                    CELTIC CROSS · 10 LÁ
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0EA]/75">
                    Phân tích toàn diện 10 khía cạnh sâu sắc từ nền tảng đến kết quả.
                  </p>
                </button>
              </div>

              {spreadType === 'three-card' && (
                <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[#D8BD83]/20 bg-[#171329]/60 p-3">
                  <span className="mr-2 text-xs text-[#B8A5D6]">Vị trí 3 lá:</span>
                  <button
                    type="button"
                    onClick={() => setThreeCardVariant('timeline')}
                    aria-pressed={threeCardVariant === 'timeline'}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      threeCardVariant === 'timeline'
                        ? 'bg-[#D8BD83] text-[#0B0914]'
                        : 'text-[#F5F0EA]/75 hover:text-[#F5F0EA]'
                    }`}
                  >
                    Quá khứ · Hiện tại · Tương lai
                  </button>
                  <button
                    type="button"
                    onClick={() => setThreeCardVariant('situation')}
                    aria-pressed={threeCardVariant === 'situation'}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      threeCardVariant === 'situation'
                        ? 'bg-[#D8BD83] text-[#0B0914]'
                        : 'text-[#F5F0EA]/75 hover:text-[#F5F0EA]'
                    }`}
                  >
                    Tình huống · Thử thách · Lời khuyên
                  </button>
                </div>
              )}
            </div>

            {/* Upright/Reversed Mode */}
            <div className="lg:col-span-4">
              <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[#D8BD83]">
                4. Chế độ bài ngược
              </h3>
              <div className="mt-4 rounded-xl border border-[#D8BD83]/25 bg-[#171329]/75 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-[#F5F0EA]">
                      Cho phép lá bài ngược (180°)
                    </p>
                    <p className="mt-1 text-xs text-[#F5F0EA]/65">
                      {allowReversed
                        ? 'Đang bật: Mỗi lá có thể xuất hiện xuôi hoặc ngược ngẫu nhiên.'
                        : 'Đang tắt: Tất cả các lá đều hiển thị ở trạng thái xuôi.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={allowReversed}
                    aria-label="Bật hoặc tắt chế độ bài ngược"
                    onClick={() => setAllowReversed((prev) => !prev)}
                    className={`relative h-7 w-12 shrink-0 rounded-lg border transition-colors ${
                      allowReversed
                        ? 'border-[#D8BD83] bg-[#D8BD83]'
                        : 'border-[#D8BD83]/40 bg-[#0B0914]'
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 rounded bg-[#0B0914] transition-transform ${
                        allowReversed ? 'translate-x-6' : 'translate-x-1 bg-[#B8A5D6]'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D8BD83]/20 pt-6">
            <p className="text-xs text-[#F5F0EA]/70">
              Chủ đề: <strong className="text-[#D8BD83]">{getTopicLabel(topicId)}</strong> ·{' '}
              Kiểu trải: <strong className="text-[#D8BD83]">{SPREAD_LABELS[spreadType]}</strong> ·{' '}
              Bài ngược: <strong className="text-[#D8BD83]">{allowReversed ? 'Bật' : 'Tắt'}</strong>
            </p>

            <button
              type="button"
              onClick={handleProceedToDraw}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83] bg-[#D8BD83] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#0B0914] shadow-[0_8px_24px_rgba(216,189,131,0.25)] transition-all hover:bg-[#E5CE9A]"
            >
              <span>Tiếp tục xào & rút bài</span>
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: SHUFFLE & DRAW */}
      {stage === 'draw' && (
        <div className="mt-8 space-y-8">
          {/* Toolbar */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[#D8BD83]/25 bg-[#171329]/80 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#F5F0EA]">
                Chạm vào từng lá bài úp để chọn đủ{' '}
                <span className="font-semibold text-[#D8BD83] tabular-nums">
                  {positions.length} lá
                </span>{' '}
                cho trải bài <span className="text-[#B8A5D6]">{SPREAD_LABELS[spreadType]}</span>.
              </p>
              <p className="mt-1 text-xs text-[#F5F0EA]/70 tabular-nums">
                Đã chọn: {drawnCards.length} / {positions.length} lá
                {shuffleCount > 0 ? ` · Đã xào bài ${shuffleCount} lần` : ''}
                {customQuestion.trim() ? ` · Câu hỏi: “${customQuestion.trim()}”` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleShuffleDeck}
                disabled={isShuffling}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/60 bg-[#0B0914]/70 px-4 py-2.5 text-xs font-semibold text-[#D8BD83] transition-colors hover:bg-[#D8BD83]/15 disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isShuffling ? 'Đang xào bài...' : 'XÀO BÀI'}</span>
              </button>

              <button
                type="button"
                onClick={handleRandomDraw}
                disabled={drawnCards.length >= positions.length || isShuffling}
                className="inline-flex items-center gap-2 rounded-lg border border-[#B8A5D6]/50 bg-[#0B0914]/70 px-4 py-2.5 text-xs font-semibold text-[#B8A5D6] transition-colors hover:border-[#B8A5D6] hover:bg-[#B8A5D6]/10 disabled:opacity-45 whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>RÚT BÀI NGẪU NHIÊN</span>
              </button>

              {drawnCards.length > 0 && (
                <button
                  type="button"
                  onClick={handleResetDraw}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BD83]/25 px-3 py-2.5 text-xs text-[#F5F0EA]/75 hover:border-[#D8BD83]/60 hover:text-[#F5F0EA] whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Chọn lại</span>
                </button>
              )}
            </div>
          </div>

          {/* 22 Face-Down Deck Grid */}
          <div
            className={`grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-11 lg:gap-3.5 ${
              isShuffling ? 'pointer-events-none' : ''
            }`}
          >
            {deckOrder.map((card, idx) => {
              const pickedIdx = drawnCards.findIndex((d) => d.cardId === card.id);
              const isPicked = pickedIdx !== -1;
              const isLimitReached = drawnCards.length >= positions.length;

              return (
                <button
                  key={card.id}
                  type="button"
                  disabled={isPicked || isLimitReached}
                  onClick={() => handlePickCard(card.id)}
                  aria-label={
                    isPicked
                      ? `Lá bài thứ ${idx + 1} đã được chọn cho vị trí ${positions[pickedIdx]?.title}`
                      : `Chọn lá bài úp số ${idx + 1}`
                  }
                  style={{
                    animationDelay: isShuffling ? `${(idx % 6) * 40}ms` : undefined
                  }}
                  className={`group relative aspect-[3/4.6] overflow-hidden rounded-lg border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD83] ${
                    isShuffling ? 'animate-shuffle-card' : ''
                  } ${
                    isPicked
                      ? 'border-[#D8BD83] opacity-40 ring-1 ring-[#D8BD83]'
                      : isLimitReached
                        ? 'border-[#D8BD83]/20 opacity-60'
                        : 'border-[#D8BD83]/45 hover:-translate-y-2 hover:border-[#D8BD83] hover:shadow-[0_10px_24px_rgba(216,189,131,0.28)]'
                  }`}
                >
                  <img
                    src={CARD_BACK_URL}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-[#171329]/25 group-hover:bg-transparent" />
                  {isPicked && (
                    <span className="absolute inset-0 flex items-center justify-center bg-[#0B0914]/75 font-[family-name:var(--font-crest)] text-xs font-bold text-[#D8BD83]">
                      #{pickedIdx + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Slots Preview */}
          <div className="rounded-2xl border border-[#D8BD83]/20 bg-[#171329]/50 p-5">
            <p className="text-xs font-medium tracking-wider text-[#B8A5D6] uppercase">
              Các vị trí trong trải bài
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {positions.map((pos, idx) => {
                const filled = Boolean(drawnCards[idx]);
                return (
                  <div
                    key={pos.index}
                    className={`rounded-lg border px-3 py-2 text-xs ${
                      filled
                        ? 'border-[#D8BD83]/70 bg-[#1F1937] text-[#D8BD83]'
                        : 'border-[#D8BD83]/20 bg-[#0B0914]/40 text-[#F5F0EA]/55'
                    }`}
                  >
                    {pos.title} · {filled ? 'Đã chọn' : 'Đang chờ'}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D8BD83]/20 pt-6">
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/30 px-4 py-2.5 text-xs font-medium text-[#F5F0EA]/80 hover:border-[#D8BD83]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Quay lại chỉnh thiết lập</span>
            </button>

            <button
              type="button"
              disabled={drawnCards.length !== positions.length}
              onClick={handleStartReveal}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83] bg-[#D8BD83] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#0B0914] transition-all hover:bg-[#E5CE9A] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <span>Bắt đầu lật bài</span>
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3 & 4: REVEAL & INTERPRETATION + SYNTHESIS */}
      {stage === 'reveal' && (
        <div className="mt-8 space-y-10">
          {/* Context bar */}
          <div className="flex flex-col gap-4 rounded-2xl border border-[#D8BD83]/25 bg-[#171329]/70 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8A5D6]">
                <span className="tabular-nums">{formatVietnameseDateTime(readingTimestamp)}</span>
                <span aria-hidden="true">·</span>
                <span>{getTopicLabel(topicId)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#D8BD83]">{SPREAD_LABELS[spreadType]}</span>
              </div>
              {customQuestion.trim() && (
                <p className="font-[family-name:var(--font-display)] text-lg italic text-[#F5F0EA]">
                  “{customQuestion.trim()}”
                </p>
              )}
            </div>

            {!allRevealed && (
              <button
                type="button"
                onClick={handleFlipAll}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/60 bg-[#0B0914]/70 px-4 py-2.5 text-xs font-semibold text-[#D8BD83] transition-colors hover:bg-[#D8BD83]/15 whitespace-nowrap shrink-0"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Lật tất cả các lá</span>
              </button>
            )}
          </div>

          {/* 3D Flip Spread Area */}
          {renderSpreadCards()}

          {/* Active Card Reading Inspector */}
          <div className="rounded-2xl border border-[#D8BD83]/35 bg-[#171329]/85 p-6 sm:p-8">
            {!activeDrawn || !activeDrawn.isRevealed || !activeCardData || !activeDetail ? (
              <div className="py-8 text-center">
                <p className="font-[family-name:var(--font-display)] text-2xl text-[#D8BD83]">
                  Nhấn vào một lá bài phía trên để lật mở thông điệp
                </p>
                <p className="mt-2 text-sm text-[#F5F0EA]/70">
                  Mỗi lá bài sẽ lật 3D và hiển thị giải nghĩa chi tiết theo chủ đề bạn đã chọn.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
                {/* Large Artwork */}
                <div className="flex flex-col items-center md:col-span-4">
                  <div className="w-52 overflow-hidden rounded-xl border border-[#D8BD83]/60 bg-[#0B0914] p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.65)]">
                    <div
                      className={`aspect-[5/6] transition-transform duration-500 ${
                        activeDrawn.isReversed ? 'rotate-180' : ''
                      }`}
                    >
                      <TarotArtwork cardId={activeCardData.id} />
                    </div>
                  </div>
                  <p className="mt-3 text-center text-xs text-[#B8A5D6]">
                    {activeCardData.symbol}
                  </p>
                </div>

                {/* Detailed Interpretation */}
                <div className="md:col-span-8">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#B8A5D6]">
                    <span className="font-semibold text-[#D8BD83]">
                      Vị trí: {activeDetail.positionTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{activeDetail.statusLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>Nguyên tố {activeCardData.element}</span>
                  </div>

                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#F5F0EA]">
                    {activeCardData.roman}. {activeCardData.nameEn} — {activeCardData.nameVi}
                  </h3>

                  <p className="mt-1 text-xs text-[#F5F0EA]/65">
                    {activeDetail.positionDescription}
                  </p>

                  <p className="mt-3 text-xs font-medium tracking-wide text-[#D8BD83]">
                    Từ khóa: {activeDetail.keywords.join(' · ')}
                  </p>

                  <div className="mt-5 space-y-4 border-t border-[#D8BD83]/20 pt-5 text-sm leading-[1.8] text-[#F5F0EA]/90">
                    <div>
                      <h4 className="font-semibold text-[#D8BD83]">
                        Giải nghĩa theo chủ đề ({getTopicLabel(topicId)})
                      </h4>
                      <p className="mt-1.5">{activeDetail.topicInterpretation}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold text-[#B8A5D6]">
                        Ý nghĩa cốt lõi của lá bài
                      </h4>
                      <p className="mt-1.5 text-[#F5F0EA]/80">{activeDetail.generalMeaning}</p>
                    </div>

                    <div className="rounded-xl border border-[#D8BD83]/25 bg-[#0B0914]/55 p-4">
                      <h4 className="text-xs font-semibold tracking-wider text-[#D8BD83] uppercase">
                        Lời khuyên dành cho bạn
                      </h4>
                      <p className="mt-1.5 font-[family-name:var(--font-display)] text-lg italic text-[#F5F0EA]">
                        “{activeDetail.advice}”
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Full Synthesis Summary when all cards are flipped */}
          {allRevealed && synthesis && (
            <div
              className="rounded-2xl border border-[#D8BD83]/45 bg-[#171329]/95 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)] sm:p-9"
              data-testid="reading-synthesis"
            >
              <div className="border-b border-[#D8BD83]/25 pb-5">
                <p className="text-xs font-medium tracking-[0.2em] text-[#B8A5D6] uppercase">
                  Tổng kết trải bài · {formatVietnameseDateTime(readingTimestamp)}
                </p>
                <h3 className="mt-1.5 font-[family-name:var(--font-display)] text-3xl font-semibold text-[#D8BD83]">
                  Bức tranh tổng thể & Thông điệp dành cho bạn
                </h3>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="space-y-4 text-sm leading-[1.8] text-[#F5F0EA]/85">
                  <div>
                    <h4 className="font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wider text-[#D8BD83] uppercase">
                      01. Năng lượng chung của trải bài
                    </h4>
                    <p className="mt-1.5">{synthesis.generalEnergy}</p>
                  </div>

                  <div>
                    <h4 className="font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wider text-[#D8BD83] uppercase">
                      02. Sự liên kết giữa các lá bài
                    </h4>
                    <p className="mt-1.5">{synthesis.cardConnections}</p>
                  </div>

                  <div>
                    <h4 className="font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wider text-[#D8BD83] uppercase">
                      03. Những thuận lợi có thể xuất hiện
                    </h4>
                    <p className="mt-1.5">{synthesis.opportunities}</p>
                  </div>
                </div>

                <div className="space-y-4 text-sm leading-[1.8] text-[#F5F0EA]/85">
                  <div>
                    <h4 className="font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wider text-[#B8A5D6] uppercase">
                      04. Những thử thách cần chú ý
                    </h4>
                    <p className="mt-1.5">{synthesis.challenges}</p>
                  </div>

                  <div>
                    <h4 className="font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wider text-[#D8BD83] uppercase">
                      05. Lời khuyên quan trọng
                    </h4>
                    <p className="mt-1.5">{synthesis.keyAdvice}</p>
                  </div>

                  <div className="rounded-xl border border-[#B8A5D6]/30 bg-[#0B0914]/65 p-4">
                    <h4 className="font-[family-name:var(--font-crest)] text-xs font-semibold tracking-wider text-[#B8A5D6] uppercase">
                      06. Thông điệp cuối cùng dành cho bạn
                    </h4>
                    <p className="mt-1.5 italic text-[#F5F0EA]/90">
                      {synthesis.closingMessage}
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Controls */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#D8BD83]/25 pt-6">
                <button
                  type="button"
                  onClick={handleSaveCurrentReading}
                  disabled={isSaved}
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSaved
                      ? 'border border-[#D8BD83]/50 bg-[#D8BD83]/20 text-[#D8BD83]'
                      : 'border border-[#D8BD83] bg-[#D8BD83] text-[#0B0914] hover:bg-[#E5CE9A]'
                  }`}
                >
                  {isSaved ? (
                    <>
                      <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                      <span>Đã lưu vào lịch sử</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                      <span>Lưu kết quả</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/40 bg-[#0B0914]/70 px-4 py-2.5 text-xs font-medium text-[#F5F0EA] transition-colors hover:border-[#D8BD83] hover:text-[#D8BD83] whitespace-nowrap shrink-0"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="h-4 w-4 text-[#D8BD83]" aria-hidden="true" />
                      <span>Đã sao chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Sao chép phần tổng kết</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleShareResult}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/40 bg-[#0B0914]/70 px-4 py-2.5 text-xs font-medium text-[#F5F0EA] transition-colors hover:border-[#D8BD83] hover:text-[#D8BD83] whitespace-nowrap shrink-0"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {copyStatus === 'shared' ? 'Đã sẵn sàng chia sẻ' : 'Chia sẻ kết quả'}
                  </span>
                </button>

                <div className="flex-1" />

                <button
                  type="button"
                  onClick={handleNewReading}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#B8A5D6]/45 px-4 py-2.5 text-xs font-medium text-[#B8A5D6] transition-colors hover:border-[#B8A5D6] hover:bg-[#B8A5D6]/10 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Trải bài mới</span>
                </button>

                <button
                  type="button"
                  onClick={onGoHome}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D8BD83]/30 px-4 py-2.5 text-xs font-medium text-[#F5F0EA]/80 transition-colors hover:border-[#D8BD83] hover:text-[#F5F0EA] whitespace-nowrap shrink-0"
                >
                  <Home className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quay lại trang chủ</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
