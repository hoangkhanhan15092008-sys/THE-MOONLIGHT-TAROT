import test from 'node:test';
import assert from 'node:assert/strict';
import { MAJOR_ARCANA_CARDS } from '../data/tarotCards';
import {
  drawRandomRemaining,
  generateReadingSynthesis,
  getCardReadingDetail,
  getSpreadPositions,
  pickCardIntoSpread,
  shuffleDeck
} from './tarotEngine';

test('MAJOR_ARCANA_CARDS contains all 22 unique Major Arcana cards (0-21)', () => {
  assert.equal(MAJOR_ARCANA_CARDS.length, 22);
  const ids = new Set(MAJOR_ARCANA_CARDS.map((c) => c.id));
  assert.equal(ids.size, 22);
  assert.equal(MAJOR_ARCANA_CARDS[0].nameEn, 'The Fool');
  assert.equal(MAJOR_ARCANA_CARDS[21].nameEn, 'The World');
});

test('getSpreadPositions returns exact counts and titles for 1, 3 (both variants), and 10 cards', () => {
  assert.equal(getSpreadPositions('one-card').length, 1);
  const timeline = getSpreadPositions('three-card', 'timeline');
  assert.equal(timeline.length, 3);
  assert.deepEqual(
    timeline.map((p) => p.title),
    ['Quá khứ', 'Hiện tại', 'Tương lai']
  );

  const situation = getSpreadPositions('three-card', 'situation');
  assert.deepEqual(
    situation.map((p) => p.title),
    ['Tình huống', 'Thử thách', 'Lời khuyên']
  );

  const celtic = getSpreadPositions('celtic-cross');
  assert.equal(celtic.length, 10);
  assert.equal(celtic[0].title, '1. Hiện tại');
  assert.equal(celtic[9].title, '10. Kết quả có khả năng xảy ra');
});

test('shuffleDeck preserves all 22 cards without mutating input', () => {
  const originalFirst = MAJOR_ARCANA_CARDS[0].id;
  const shuffled = shuffleDeck(MAJOR_ARCANA_CARDS, () => 0.42);
  assert.equal(shuffled.length, 22);
  assert.equal(MAJOR_ARCANA_CARDS[0].id, originalFirst);
  assert.equal(new Set(shuffled.map((c) => c.id)).size, 22);
});

test('pickCardIntoSpread prevents duplicates and enforces upright/reversed toggle', () => {
  const positions = getSpreadPositions('three-card', 'timeline');
  let drawn = pickCardIntoSpread([], 18, positions, false, () => 0.01);
  assert.equal(drawn.length, 1);
  assert.equal(drawn[0].isReversed, false);

  // Attempting to pick duplicate card 18 should be ignored
  drawn = pickCardIntoSpread(drawn, 18, positions, true, () => 0.01);
  assert.equal(drawn.length, 1);

  // Picking distinct card with allowReversed=true and low rng should produce reversed
  drawn = pickCardIntoSpread(drawn, 17, positions, true, () => 0.1);
  assert.equal(drawn.length, 2);
  assert.equal(drawn[1].isReversed, true);
});

test('drawRandomRemaining fills exact number of unique cards for Celtic Cross', () => {
  const positions = getSpreadPositions('celtic-cross');
  const initial = pickCardIntoSpread([], 0, positions, false);
  const completed = drawRandomRemaining(MAJOR_ARCANA_CARDS, initial, positions, true, () => 0.5);
  assert.equal(completed.length, 10);
  assert.equal(new Set(completed.map((c) => c.cardId)).size, 10);
});

test('getCardReadingDetail changes interpretation by topic and orientation', () => {
  const positions = getSpreadPositions('one-card');
  const drawnUpright = pickCardIntoSpread([], 6, positions, false);
  const loveDetail = getCardReadingDetail(drawnUpright[0], 'love', 'Người ấy đang nghĩ gì về mình?');
  const careerDetail = getCardReadingDetail(drawnUpright[0], 'career');
  assert.notEqual(loveDetail.topicInterpretation, careerDetail.topicInterpretation);
  assert.ok(loveDetail.topicInterpretation.includes('Người ấy đang nghĩ gì về mình?'));
  assert.equal(loveDetail.statusLabel, 'Bài Xuôi (Upright)');

  const drawnReversed = pickCardIntoSpread([], 6, positions, true, () => 0.1);
  const reversedDetail = getCardReadingDetail(drawnReversed[0], 'love');
  assert.equal(reversedDetail.statusLabel, 'Bài Ngược (Reversed)');
  assert.notEqual(reversedDetail.advice, loveDetail.advice);
});

test('generateReadingSynthesis returns all 6 non-empty empathetic summary fields', () => {
  const positions = getSpreadPositions('three-card', 'situation');
  const drawn = drawRandomRemaining(MAJOR_ARCANA_CARDS, [], positions, true, () => 0.2);
  const synthesis = generateReadingSynthesis(drawn, 'healing', 'three-card', 'Mình nên làm gì?');
  assert.ok(synthesis.generalEnergy.length > 30);
  assert.ok(synthesis.cardConnections.length > 30);
  assert.ok(synthesis.opportunities.length > 30);
  assert.ok(synthesis.challenges.length > 30);
  assert.ok(synthesis.keyAdvice.length > 30);
  assert.ok(synthesis.closingMessage.length > 30);
});
