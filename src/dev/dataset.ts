import { flashcards as realCards } from '../data/flashcards';
import type { Flashcard } from '../types';
import { buildWorstCase } from './worstCase';

// Dev-only: ?data=worst|empty|one|huge swaps the deck at the one place the app reads it.
export const DATA_MODES = [
  { value: 'demo', label: 'Demo data' },
  { value: 'worst', label: 'Worst case' },
  { value: 'empty', label: 'Empty' },
  { value: 'one', label: 'One' },
  { value: 'huge', label: '1,000 rows' },
] as const;

export type DataMode = (typeof DATA_MODES)[number]['value'];

export function currentDataMode(): DataMode {
  const wanted = new URLSearchParams(window.location.search).get('data');
  return DATA_MODES.find((m) => m.value === wanted)?.value ?? 'demo';
}

function pick(mode: DataMode): Array<Flashcard> {
  switch (mode) {
    case 'worst':
      return buildWorstCase();
    case 'empty':
      return [];
    case 'one':
      return realCards.slice(0, 1);
    case 'huge':
      // Unique ids, so grading in this mode never touches progress saved for a real card
      return Array.from({ length: 1000 }, (_, i) => {
        const card = realCards[i % realCards.length];
        return { ...card, id: `${card.id}-dev${i}` };
      });
    default:
      return realCards;
  }
}

export const flashcards: Array<Flashcard> = import.meta.env.DEV ? pick(currentDataMode()) : realCards;
