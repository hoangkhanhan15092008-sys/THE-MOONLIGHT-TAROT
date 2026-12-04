import { useEffect, useState } from 'react';
import { Menu, Music, Volume2, VolumeX, X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { DeckGallery } from './components/DeckGallery';
import { HeroSection } from './components/HeroSection';
import { HistoryView } from './components/HistoryView';
import { ReadingStudio } from './components/ReadingStudio';
import { StarfieldBackground } from './components/StarfieldBackground';
import { AppSection, SavedReading } from './types/tarot';
import { soundEngine } from './utils/soundEngine';
import {
  addReadingToHistory,
  clearReadingHistory,
  loadReadingHistory,
  removeReadingFromHistory
} from './utils/storage';

const NAV_ITEMS: Array<{ id: AppSection; label: string }> = [
  { id: 'home', label: 'Trang chủ' },
  { id: 'reading', label: 'Trải bài Tarot' },
  { id: 'deck', label: 'Bộ bài Tarot' },
  { id: 'history', label: 'Lịch sử trải bài' },
  { id: 'about', label: 'Giới thiệu' }
];

export default function App() {
  const [activeSection, setActiveSection] = useState<AppSection>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'reading';
      }
    }
    return 'home';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [history, setHistory] = useState<SavedReading[]>(() => loadReadingHistory());

  // Ambient music defaults to OFF; flip sound defaults to ON
  const [musicEnabled, setMusicEnabled] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);

  useEffect(() => {
    return () => {
      soundEngine.stopAmbientMusic();
    };
  }, []);

  const navigateTo = (section: AppSection) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleMusic = () => {
    if (musicEnabled) {
      soundEngine.stopAmbientMusic();
      setMusicEnabled(false);
    } else {
      const started = soundEngine.startAmbientMusic();
      setMusicEnabled(started);
    }
  };

  const handleSaveReading = (reading: SavedReading) => {
    const updated = addReadingToHistory(reading);
    setHistory(updated);
  };

  const handleDeleteEntry = (id: string) => {
    const updated = removeReadingFromHistory(id);
    setHistory(updated);
  };

  const handleClearHistory = () => {
    const updated = clearReadingHistory();
    setHistory(updated);
  };

  return (
    <div className="relative flex min-h-screen flex-col text-[#F5F0EA]">
      <StarfieldBackground />

      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-[#D8BD83]/20 bg-[#0B0914]/88 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-5 py-4 sm:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-[family-name:var(--font-crest)] text-base font-semibold tracking-[0.16em] text-[#D8BD83] transition-colors hover:text-[#F5F0EA] whitespace-nowrap shrink-0 sm:text-lg"
          >
            THE MOONLIGHT TAROT
          </button>

          {/* Zone 2: Clean single-line Nav Links */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`border-b-2 pb-0.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-[#D8BD83] text-[#D8BD83]'
                      : 'border-transparent text-[#F5F0EA]/75 hover:border-[#D8BD83]/40 hover:text-[#F5F0EA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('reading')}
              className="hidden rounded-lg border border-[#D8BD83]/80 bg-[#D8BD83] px-4 py-2 text-xs font-semibold tracking-wide text-[#0B0914] transition-colors hover:bg-[#E5CE9A] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              Trải bài ngay
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
              className="inline-flex items-center justify-center rounded-lg border border-[#D8BD83]/35 p-2 text-[#D8BD83] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu di động"
            className="border-t border-[#D8BD83]/20 bg-[#171329] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col space-y-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.id)}
                    className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#D8BD83]/15 text-[#D8BD83]'
                        : 'text-[#F5F0EA]/80 hover:bg-[#0B0914]/40'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1">
        {activeSection === 'home' && (
          <HeroSection
            onStartReading={() => navigateTo('reading')}
            onExploreDeck={() => navigateTo('deck')}
          />
        )}
        {activeSection === 'reading' && (
          <ReadingStudio
            musicEnabled={musicEnabled}
            onToggleMusic={toggleMusic}
            sfxEnabled={sfxEnabled}
            onToggleSfx={() => setSfxEnabled((prev) => !prev)}
            onSaveReading={handleSaveReading}
            onGoHome={() => navigateTo('home')}
          />
        )}
        {activeSection === 'deck' && <DeckGallery />}
        {activeSection === 'history' && (
          <HistoryView
            history={history}
            onDeleteEntry={handleDeleteEntry}
            onClearAll={handleClearHistory}
            onStartNewReading={() => navigateTo('reading')}
          />
        )}
        {activeSection === 'about' && (
          <AboutSection onStartReading={() => navigateTo('reading')} />
        )}
      </main>

      {/* Quiet Editorial Footer with integrated Audio Controls */}
      <footer className="relative z-10 mt-12 border-t border-[#D8BD83]/15 bg-[#0B0914]/85 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-5 text-xs text-[#F5F0EA]/65 md:flex-row md:items-center sm:px-8">
          <div className="space-y-1">
            <div>
              <span className="font-[family-name:var(--font-crest)] tracking-wider text-[#D8BD83]">
                THE MOONLIGHT TAROT
              </span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Listen to the whispers of the universe.</span>
            </div>
            <p className="text-[#F5F0EA]/55">
              Không gian chiêm nghiệm nội tâm · Dữ liệu được lưu riêng tư trên trình duyệt của bạn.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[#D8BD83]/30 bg-[#171329]/90 px-3 py-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleMusic}
              aria-pressed={musicEnabled}
              aria-label={musicEnabled ? 'Tắt nhạc nền thư giãn' : 'Bật nhạc nền thư giãn'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                musicEnabled
                  ? 'bg-[#D8BD83] text-[#0B0914]'
                  : 'text-[#F5F0EA]/80 hover:text-[#D8BD83]'
              }`}
            >
              <Music className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{musicEnabled ? 'Nhạc: Bật' : 'Nhạc: Tắt'}</span>
            </button>

            <span className="h-4 w-px bg-[#D8BD83]/25" aria-hidden="true" />

            <button
              type="button"
              onClick={() => setSfxEnabled((prev) => !prev)}
              aria-pressed={sfxEnabled}
              aria-label={sfxEnabled ? 'Tắt âm thanh lật bài' : 'Bật âm thanh lật bài'}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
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
      </footer>
    </div>
  );
}
