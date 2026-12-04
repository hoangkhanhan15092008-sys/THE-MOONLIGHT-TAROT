import { MAJOR_ARCANA_CARDS } from '../data/tarotCards';
import {
  CardReadingDetail,
  DrawnCard,
  ReadingSynthesis,
  SpreadPosition,
  SpreadType,
  TarotCardData,
  TarotElement,
  ThreeCardVariant,
  TopicId,
  TopicOption
} from '../types/tarot';

export const TOPIC_OPTIONS: TopicOption[] = [
  {
    id: 'love',
    label: 'Tình yêu và các mối quan hệ',
    subtitle: 'Nhịp đập trái tim, sự thấu hiểu và kết nối giữa hai người'
  },
  {
    id: 'career',
    label: 'Công việc và học tập',
    subtitle: 'Định hướng sự nghiệp, dự án, học vấn và phát triển năng lực'
  },
  {
    id: 'finance',
    label: 'Tài chính và tiền bạc',
    subtitle: 'Dòng tiền, sự ổn định vật chất và các quyết định đầu tư'
  },
  {
    id: 'overview',
    label: 'Tổng quan cuộc sống',
    subtitle: 'Bức tranh toàn cảnh về giai đoạn bạn đang đi qua'
  },
  {
    id: 'daily',
    label: 'Năng lượng trong ngày',
    subtitle: 'Thông điệp nhẹ nhàng nâng đỡ tâm trí cho ngày hôm nay'
  },
  {
    id: 'future',
    label: 'Tương lai gần',
    subtitle: 'Xu hướng chuyển động tự nhiên trong những tuần sắp tới'
  },
  {
    id: 'family',
    label: 'Gia đình và bạn bè',
    subtitle: 'Sự gắn kết, sẻ chia và hòa hợp với những người thân quen'
  },
  {
    id: 'healing',
    label: 'Chữa lành và phát triển bản thân',
    subtitle: 'Chăm sóc nội tâm, buông bỏ áp lực và nuôi dưỡng bình an'
  },
  {
    id: 'custom',
    label: 'Câu hỏi riêng',
    subtitle: 'Đặt một câu hỏi cụ thể đang hiện diện trong tâm trí bạn'
  }
];

export const EXAMPLE_QUESTIONS: string[] = [
  'Người ấy đang nghĩ gì về mình?',
  'Chuyện tình cảm sắp tới sẽ như thế nào?',
  'Công việc và học tập có thuận lợi không?',
  'Tháng này có điều gì cần chú ý?',
  'Mình nên lựa chọn hướng đi nào?'
];

export const SPREAD_LABELS: Record<SpreadType, string> = {
  'one-card': 'One Card · 1 Lá',
  'three-card': 'Three Card · 3 Lá',
  'celtic-cross': 'Celtic Cross · 10 Lá'
};

export function getSpreadPositions(
  spreadType: SpreadType,
  threeCardVariant: ThreeCardVariant = 'timeline'
): SpreadPosition[] {
  if (spreadType === 'one-card') {
    return [
      {
        index: 0,
        title: 'Thông điệp hiện tại',
        description: 'Năng lượng chủ đạo hôm nay và lời khuyên cốt lõi dành riêng cho bạn'
      }
    ];
  }

  if (spreadType === 'three-card') {
    if (threeCardVariant === 'situation') {
      return [
        {
          index: 0,
          title: 'Tình huống',
          description: 'Bức tranh hiện thực và tâm điểm của vấn đề bạn đang đặt câu hỏi'
        },
        {
          index: 1,
          title: 'Thử thách',
          description: 'Điểm nghẽn, cảm xúc hoặc yếu tố cần bạn nhìn nhận thấu đáo hơn'
        },
        {
          index: 2,
          title: 'Lời khuyên',
          description: 'Hướng ứng xử và thái độ giúp bạn giữ sự cân bằng tốt nhất'
        }
      ];
    }

    return [
      {
        index: 0,
        title: 'Quá khứ',
        description: 'Những hạt giống, trải nghiệm hoặc bối cảnh đã dẫn bạn đến hiện tại'
      },
      {
        index: 1,
        title: 'Hiện tại',
        description: 'Năng lượng đang vận hành trực tiếp quanh bạn ngay lúc này'
      },
      {
        index: 2,
        title: 'Tương lai',
        description: 'Xu hướng tự nhiên đang mở ra nếu bạn tiếp tục bước đi với nhận thức hiện tại'
      }
    ];
  }

  return [
    { index: 0, title: '1. Hiện tại', description: 'Trạng thái trung tâm và năng lượng bao trùm vấn đề lúc này' },
    { index: 1, title: '2. Thử thách', description: 'Yếu tố đối trọng, rào cản hoặc bài học đang giao cắt với bạn' },
    { index: 2, title: '3. Nền tảng vấn đề', description: 'Gốc rễ sâu xa bên dưới câu chuyện và động lực tiềm ẩn' },
    { index: 3, title: '4. Ảnh hưởng quá khứ', description: 'Sự việc hoặc ký ức gần đây đang dần lùi lại nhưng vẫn còn dư âm' },
    { index: 4, title: '5. Mục tiêu hoặc điều đang hướng đến', description: 'Khát vọng cao nhất hoặc kết quả lý tưởng bạn mong muốn' },
    { index: 5, title: '6. Tương lai gần', description: 'Chuyển biến nhẹ nhàng có khả năng xuất hiện trong giai đoạn kế tiếp' },
    { index: 6, title: '7. Quan điểm bản thân', description: 'Cách bạn nhìn nhận chính mình và câu hỏi này ở tầng nội tâm' },
    { index: 7, title: '8. Ảnh hưởng bên ngoài', description: 'Môi trường, con người hoặc hoàn cảnh xung quanh đang tác động' },
    { index: 8, title: '9. Hy vọng và nỗi lo', description: 'Điều trái tim bạn mong mỏi song song với nỗi băn khoăn thầm kín' },
    { index: 9, title: '10. Kết quả có khả năng xảy ra', description: 'Điểm hội tụ tự nhiên của các dòng năng lượng nếu bạn giữ hướng đi hiện tại' }
  ];
}

export function getCardById(cardId: number): TarotCardData {
  const found = MAJOR_ARCANA_CARDS.find((card) => card.id === cardId);
  return found ?? MAJOR_ARCANA_CARDS[0];
}

export function getTopicLabel(topicId: TopicId): string {
  return TOPIC_OPTIONS.find((t) => t.id === topicId)?.label ?? 'Tổng quan cuộc sống';
}

/**
 * Fisher-Yates shuffle returning a new array without mutating the source deck.
 */
export function shuffleDeck<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }
  return copy;
}

/**
 * Picks a specific card into the next open spread position.
 * Guarantees no duplicate cardId in the same spread and respects allowReversed.
 */
export function pickCardIntoSpread(
  currentDrawn: DrawnCard[],
  cardId: number,
  positions: SpreadPosition[],
  allowReversed: boolean,
  rng: () => number = Math.random
): DrawnCard[] {
  if (currentDrawn.length >= positions.length) {
    return currentDrawn;
  }
  if (currentDrawn.some((item) => item.cardId === cardId)) {
    return currentDrawn;
  }

  const nextPosition = positions[currentDrawn.length];
  const isReversed = allowReversed ? rng() < 0.36 : false;

  return [
    ...currentDrawn,
    {
      cardId,
      positionIndex: nextPosition.index,
      positionTitle: nextPosition.title,
      positionDescription: nextPosition.description,
      isReversed,
      isRevealed: false
    }
  ];
}

/**
 * Draws remaining required cards randomly from the available deck without duplicates.
 */
export function drawRandomRemaining(
  shuffledDeck: TarotCardData[],
  currentDrawn: DrawnCard[],
  positions: SpreadPosition[],
  allowReversed: boolean,
  rng: () => number = Math.random
): DrawnCard[] {
  const pickedIds = new Set(currentDrawn.map((c) => c.cardId));
  const available = shuffledDeck.filter((c) => !pickedIds.has(c.id));
  const randomizedAvailable = shuffleDeck(available, rng);

  let next = [...currentDrawn];
  for (const card of randomizedAvailable) {
    if (next.length >= positions.length) break;
    next = pickCardIntoSpread(next, card.id, positions, allowReversed, rng);
  }
  return next;
}

/**
 * Returns tailored Vietnamese interpretation for a specific card, orientation, topic, and position.
 */
export function getCardReadingDetail(
  drawn: DrawnCard,
  topicId: TopicId,
  customQuestion?: string
): CardReadingDetail {
  const card = getCardById(drawn.cardId);
  const orientationKey = drawn.isReversed ? 'reversed' : 'upright';

  let topicText = card.overviewMeaning[orientationKey];
  if (topicId === 'love') {
    topicText = card.loveMeaning[orientationKey];
  } else if (topicId === 'career') {
    topicText = card.careerMeaning[orientationKey];
  } else if (topicId === 'finance') {
    topicText = card.financeMeaning[orientationKey];
  } else if (topicId === 'healing' || topicId === 'family') {
    topicText = card.healingMeaning[orientationKey];
  } else if (topicId === 'custom') {
    topicText = `${card.overviewMeaning[orientationKey]} ${card.healingMeaning[orientationKey]}`;
  }

  const questionNote =
    customQuestion && customQuestion.trim().length > 0
      ? `Khi soi chiếu vào câu hỏi "${customQuestion.trim()}" tại vị trí ${drawn.positionTitle}, lá bài gợi mở rằng: `
      : `Tại vị trí ${drawn.positionTitle}, năng lượng của lá bài nhắc nhở rằng: `;

  return {
    positionTitle: drawn.positionTitle,
    positionDescription: drawn.positionDescription,
    statusLabel: drawn.isReversed ? 'Bài Ngược (Reversed)' : 'Bài Xuôi (Upright)',
    keywords: drawn.isReversed ? card.keywordsReversed : card.keywords,
    topicInterpretation: `${questionNote}${topicText}`,
    generalMeaning: drawn.isReversed ? card.reversedMeaning : card.uprightMeaning,
    advice: card.advice[orientationKey]
  };
}

/**
 * Synthesizes an empathetic, cohesive, non-deterministic summary across all drawn cards.
 */
export function generateReadingSynthesis(
  drawnCards: DrawnCard[],
  topicId: TopicId,
  spreadType: SpreadType,
  customQuestion?: string
): ReadingSynthesis {
  const cards = drawnCards.map((d) => ({
    drawn: d,
    data: getCardById(d.cardId)
  }));

  const topicLabel = getTopicLabel(topicId);
  const reversedCount = cards.filter((c) => c.drawn.isReversed).length;
  const uprightCount = cards.length - reversedCount;

  const elementCounts: Record<TarotElement, number> = {
    Lửa: 0,
    Nước: 0,
    Khí: 0,
    Đất: 0,
    'Tinh Tú': 0
  };
  for (const item of cards) {
    elementCounts[item.data.element] += 1;
  }

  const dominantElement = (Object.entries(elementCounts).sort((a, b) => b[1] - a[1])[0]?.[0] ??
    'Khí') as TarotElement;

  const elementThemes: Record<TarotElement, string> = {
    Lửa: 'sức sống, ý chí chủ động và ngọn lửa chuyển hóa từ bên trong',
    Nước: 'chiều sâu cảm xúc, trực giác nhạy bén và dòng chảy chữa lành',
    Khí: 'sự sáng suốt của tư duy, giao tiếp chân thành và góc nhìn rộng mở',
    Đất: 'sự vững chãi thực tế, tính kiên nhẫn và việc xây dựng nền tảng bền lâu',
    'Tinh Tú': 'sự kết nối tinh thần và niềm tin vào bức tranh lớn hơn'
  };

  const firstCard = cards[0];
  const lastCard = cards[cards.length - 1];
  const avgArcanaId =
    cards.reduce((sum, item) => sum + item.data.id, 0) / Math.max(cards.length, 1);

  const stageNote =
    avgArcanaId <= 7
      ? 'Các lá bài nghiêng về nhóm Ẩn Chính đầu tiên (0–VII), nhấn mạnh chủ đề khởi đầu, định hình bản sắc cá nhân và hành động có chủ đích trong thế giới thực.'
      : avgArcanaId <= 14
        ? 'Trọng tâm trải bài nằm ở chặng giữa bộ Ẩn Chính (VIII–XIV), xoay quanh sự trưởng thành nội tâm, cân bằng cảm xúc và chuyển hóa những bài học sâu sắc.'
        : 'Các lá bài thuộc chặng cuối bộ Ẩn Chính (XV–XXI) xuất hiện nổi bật, phản ánh những nhận thức mang tính bước ngoặt, sự giải tỏa gánh nặng cũ và mở rộng tầm nhìn.';

  const orientationTone =
    reversedCount === 0
      ? 'Toàn bộ lá bài đều xuất hiện ở trạng thái xuôi, cho thấy dòng năng lượng đang vận hành tương đối thông suốt và dễ nhận biết trên bề mặt.'
      : reversedCount > uprightCount
        ? 'Số lượng lá ngược chiếm ưu thế nhẹ, không phải dấu hiệu xấu mà là lời mời bạn quay vào quan sát thế giới nội tâm, rà soát những điều đang còn chần chừ chưa nói ra.'
        : 'Sự đan xen giữa lá xuôi và lá ngược phản ánh quá trình chuyển tiếp tự nhiên: có phần đã sẵn sàng tỏa sáng bên ngoài, có phần vẫn cần thêm sự chăm chút dịu dàng bên trong.';

  const questionRef =
    customQuestion && customQuestion.trim().length > 0
      ? `cho câu hỏi "${customQuestion.trim()}" `
      : '';

  const generalEnergy = `Trong chủ đề ${topicLabel} ${questionRef}(trải bài ${SPREAD_LABELS[spreadType]}), nguyên tố ${dominantElement} giữ vai trò dẫn dắt — mang theo ${elementThemes[dominantElement]}. ${orientationTone}`;

  const cardConnections =
    cards.length === 1
      ? `Lá ${firstCard.data.nameEn} (${firstCard.data.nameVi}) đứng một mình như một tấm gương tập trung toàn bộ ánh sáng vào điểm cốt lõi nhất lúc này. ${stageNote}`
      : `Hành trình năng lượng mở ra từ ${firstCard.data.nameEn} (${firstCard.data.nameVi}) ở vị trí khởi điểm và hội tụ về ${lastCard.data.nameEn} (${lastCard.data.nameVi}) ở điểm kết nối. ${stageNote}`;

  const uprightHighlight = cards.find((c) => !c.drawn.isReversed) ?? firstCard;
  const opportunities = `Điểm tựa thuận lợi nhất đang nằm ở năng lượng của ${uprightHighlight.data.nameEn} (${uprightHighlight.data.nameVi}): ${uprightHighlight.data.advice.upright} Khi bạn nuôi dưỡng những phẩm chất như ${uprightHighlight.data.keywords.slice(0, 2).join(' và ').toLowerCase()}, mọi cuộc đối thoại và bước đi sẽ trở nên nhẹ nhàng hơn.`;

  const challengeCard = cards.find((c) => c.drawn.isReversed) ?? (cards[1] ?? firstCard);
  const challenges = `Điều cần quan sát chậm lại xoay quanh thông điệp của ${challengeCard.data.nameEn} (${challengeCard.data.nameVi})${challengeCard.drawn.isReversed ? ' ở vị trí ngược' : ''}. Hãy để ý xem bản thân có đang rơi vào trạng thái ${challengeCard.drawn.isReversed ? challengeCard.data.keywordsReversed[0].toLowerCase() : 'vội vàng hoặc tự tạo áp lực'} hay không, từ đó nhẹ nhàng điều chỉnh nhịp độ thay vì tự trách mình.`;

  const keyAdvice = `${lastCard.data.advice[lastCard.drawn.isReversed ? 'reversed' : 'upright']} Đồng thời, hãy giữ sự tỉnh táo và tử tế với chính mình trong từng quyết định nhỏ hàng ngày — bởi chính những lựa chọn có ý thức mới là yếu tố tạo nên tương lai.`;

  const closingMessage =
    'Những lá bài Tarot không định đoạt sẵn số phận hay trói buộc bạn vào bất kỳ kịch bản cố định nào. Chúng chỉ như ánh trăng soi lên mặt hồ tĩnh lặng để bạn nhìn rõ điều đang có trong lòng mình hôm nay. Hãy mang theo sự bình tĩnh, tin vào khả năng tự chữa lành của bản thân và bước tiếp theo nhịp điệu khiến bạn thấy an yên nhất.';

  return {
    generalEnergy,
    cardConnections,
    opportunities,
    challenges,
    keyAdvice,
    closingMessage
  };
}

export function formatReadingForShare(params: {
  topicLabel: string;
  spreadLabel: string;
  question: string;
  createdAtLabel: string;
  drawnCards: DrawnCard[];
  synthesis: ReadingSynthesis;
}): string {
  const cardLines = params.drawnCards
    .map((drawn) => {
      const card = getCardById(drawn.cardId);
      const status = drawn.isReversed ? 'Ngược' : 'Xuôi';
      return `- ${drawn.positionTitle}: ${card.roman}. ${card.nameEn} (${card.nameVi}) [${status}]`;
    })
    .join('\n');

  return [
    'THE MOONLIGHT TAROT — Listen to the whispers of the universe.',
    `Thời gian: ${params.createdAtLabel}`,
    `Chủ đề: ${params.topicLabel}`,
    `Kiểu trải bài: ${params.spreadLabel}`,
    params.question.trim() ? `Câu hỏi: ${params.question.trim()}` : '',
    '',
    'CÁC LÁ BÀI ĐÃ RÚT:',
    cardLines,
    '',
    'TỔNG KẾT TRẢI BÀI:',
    `• Năng lượng chung: ${params.synthesis.generalEnergy}`,
    `• Lời khuyên quan trọng: ${params.synthesis.keyAdvice}`,
    `• Thông điệp cuối cùng: ${params.synthesis.closingMessage}`
  ]
    .filter(Boolean)
    .join('\n');
}
