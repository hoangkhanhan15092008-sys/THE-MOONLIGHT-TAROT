import React from 'react';
import { Moon, Sparkles, Compass } from 'lucide-react';

interface HeroSectionProps {
  onStartReading: () => void;
  onExploreDeck: () => void;
}

const HERO_IMAGE_URL = '/src/assets/images/hero_tarot_deck_1796351034108.jpg';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartReading,
  onExploreDeck
}) => {
  return (
    <section className="relative mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 lg:pb-24 lg:pt-16">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Editorial headline & primary CTA */}
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="mb-4 text-xs font-medium tracking-[0.22em] text-[#B8A5D6] uppercase">
            THE MOONLIGHT TAROT · Listen to the whispers of the universe
          </p>

          <h1
            className="font-[family-name:var(--font-display)] text-4xl font-semibold leading-[1.15] tracking-tight text-[#F5F0EA] sm:text-5xl lg:text-[3.6rem]"
            style={{ textWrap: 'balance' }}
          >
            Vũ trụ đang muốn nhắn gửi điều gì đến bạn?
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[#F5F0EA]/80 sm:text-lg">
            Tarot không phải lời tiên tri định đoạt sẵn số phận, mà là tấm gương tĩnh lặng
            giúp bạn lắng nghe trực giác, gọi tên cảm xúc đang ẩn giấu và tìm thấy sự sáng
            suốt dịu dàng trước những ngã rẽ của cuộc sống.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartReading}
              className="inline-flex items-center justify-center gap-2.5 rounded-lg border border-[#D8BD83] bg-[#D8BD83] px-7 py-3.5 text-sm font-semibold tracking-wider text-[#0B0914] shadow-[0_8px_28px_rgba(216,189,131,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5CE9A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD83] whitespace-nowrap shrink-0"
            >
              <span>BẮT ĐẦU TRẢI BÀI</span>
            </button>

            <button
              type="button"
              onClick={onExploreDeck}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D8BD83]/35 bg-[#171329]/70 px-6 py-3.5 text-sm font-medium text-[#F5F0EA] transition-all duration-200 hover:border-[#D8BD83]/75 hover:bg-[#171329] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8BD83] whitespace-nowrap shrink-0"
            >
              Khám phá 22 lá Ẩn Chính
            </button>
          </div>

          {/* Unboxed quiet editorial metadata strip */}
          <div className="mt-10 border-t border-[#D8BD83]/20 pt-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <div className="mb-1.5 flex items-center gap-2 text-[#D8BD83]">
                  <Moon className="h-4 w-4" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-crest)] text-xs tracking-wider uppercase">
                    22 Major Arcana
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#F5F0EA]/70">
                  Giải nghĩa sâu sắc theo từng chủ đề, trạng thái xuôi và ngược 180°.
                </p>
              </div>
              <div>
                <div className="mb-1.5 flex items-center gap-2 text-[#D8BD83]">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-crest)] text-xs tracking-wider uppercase">
                    3 Kiểu Trải Bài
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#F5F0EA]/70">
                  Từ thông điệp 1 lá mỗi ngày đến Three Card và Celtic Cross 10 lá.
                </p>
              </div>
              <div>
                <div className="mb-1.5 flex items-center gap-2 text-[#D8BD83]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="font-[family-name:var(--font-crest)] text-xs tracking-wider uppercase">
                    Riêng Tư & Chữa Lành
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[#F5F0EA]/70">
                  Tự xào và rút bài trực tiếp, lưu nhật ký trải bài ngay trên trình duyệt.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Mystical Tarot Deck Showcase */}
        <div className="lg:col-span-5">
          <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#D8BD83]/35 bg-[#171329] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            {/* Fallback vector emblem if image is loading */}
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#171329] p-8 text-center">
              <Moon className="mb-3 h-10 w-10 text-[#D8BD83]/60" aria-hidden="true" />
              <span className="font-[family-name:var(--font-crest)] text-sm tracking-widest text-[#D8BD83]/80">
                THE MOONLIGHT TAROT
              </span>
            </div>

            <img
              src={HERO_IMAGE_URL}
              alt="Bộ bài Tarot huyền bí dưới ánh nến và vầng trăng khuyết vàng champagne"
              referrerPolicy="no-referrer"
              className="relative z-10 h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />

            <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0B0914] via-[#0B0914]/25 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 z-30 p-6">
              <p className="font-[family-name:var(--font-display)] text-lg italic text-[#F5F0EA]">
                “Khi tâm trí đủ tĩnh, những lá bài sẽ trở thành tiếng vọng dịu dàng của chính lòng bạn.”
              </p>
              <p className="mt-1.5 text-xs text-[#D8BD83]">
                Bộ Ẩn Chính · Phiên bản Ánh Trăng
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
