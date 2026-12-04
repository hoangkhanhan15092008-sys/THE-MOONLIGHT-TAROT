import { SavedReading } from '../types/tarot';

const STORAGE_KEY = 'the_moonlight_tarot_history_v1';

export function loadReadingHistory(): SavedReading[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReadingHistory(entries: SavedReading[]): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries.slice(0, 50)));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function addReadingToHistory(entry: SavedReading): SavedReading[] {
  const existing = loadReadingHistory().filter((item) => item.id !== entry.id);
  const updated = [entry, ...existing].slice(0, 50);
  saveReadingHistory(updated);
  return updated;
}

export function removeReadingFromHistory(id: string): SavedReading[] {
  const updated = loadReadingHistory().filter((item) => item.id !== id);
  saveReadingHistory(updated);
  return updated;
}

export function clearReadingHistory(): SavedReading[] {
  saveReadingHistory([]);
  return [];
}

export function formatVietnameseDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).format(date);
  } catch {
    return isoString;
  }
}
