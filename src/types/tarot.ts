export type TopicId =
  | 'love'
  | 'career'
  | 'finance'
  | 'overview'
  | 'daily'
  | 'future'
  | 'family'
  | 'healing'
  | 'custom';

export type SpreadType = 'one-card' | 'three-card' | 'celtic-cross';

export type ThreeCardVariant = 'timeline' | 'situation';

export type TarotElement = 'Lửa' | 'Nước' | 'Khí' | 'Đất' | 'Tinh Tú';

export interface OrientationText {
  upright: string;
  reversed: string;
}

export interface TarotCardData {
  id: number;
  roman: string;
  nameEn: string;
  nameVi: string;
  symbol: string;
  element: TarotElement;
  astrology: string;
  keywords: string[];
  keywordsReversed: string[];
  uprightMeaning: string;
  reversedMeaning: string;
  loveMeaning: OrientationText;
  careerMeaning: OrientationText;
  financeMeaning: OrientationText;
  healingMeaning: OrientationText;
  overviewMeaning: OrientationText;
  advice: OrientationText;
}

export interface TopicOption {
  id: TopicId;
  label: string;
  subtitle: string;
}

export interface SpreadPosition {
  index: number;
  title: string;
  description: string;
}

export interface DrawnCard {
  cardId: number;
  positionIndex: number;
  positionTitle: string;
  positionDescription: string;
  isReversed: boolean;
  isRevealed: boolean;
}

export interface CardReadingDetail {
  positionTitle: string;
  positionDescription: string;
  statusLabel: string;
  keywords: string[];
  topicInterpretation: string;
  generalMeaning: string;
  advice: string;
}

export interface ReadingSynthesis {
  generalEnergy: string;
  cardConnections: string;
  opportunities: string;
  challenges: string;
  keyAdvice: string;
  closingMessage: string;
}

export interface SavedReading {
  id: string;
  createdAt: string;
  topicId: TopicId;
  topicLabel: string;
  question: string;
  spreadType: SpreadType;
  spreadLabel: string;
  threeCardVariant?: ThreeCardVariant;
  allowReversed: boolean;
  drawnCards: DrawnCard[];
  synthesis: ReadingSynthesis;
}

export type AppSection = 'home' | 'reading' | 'deck' | 'history' | 'about';
