import { Clue } from '../types/game';

/**
 * Three discoverable clues placed on real-world locations in the Brussels photo.
 * Together, they allow the player to deduce: Cold + Fruity + Fizzy.
 */
export const CLUES: Clue[] = [
  {
    id: 'clue-temperature',
    title: 'Shop Window Note (Across the Street)',
    sourceLabel: 'Shop Window',
    shortSummary: 'Dislikes warm drinks',
    fullText:
      'Taped inside the red corner shop window: "Deoms glared at the kettle earlier and muttered: \'Warm drinks are a crime.\' Keep anything warm away from him."',
    x: 522,
    y: 292,
    photoX: 25,
    photoY: 48,
  },
  {
    id: 'clue-flavor',
    title: 'Receipt Stuck Under Street Bin',
    sourceLabel: 'Street Bin',
    shortSummary: 'Dislikes bitter · Prefers fruity',
    fullText:
      'Crumpled corner-shop receipt wedged under the black street bin: "If it tastes bitter, I\'m pouring it out. Give me something fruity or don\'t bother."',
    x: 585,
    y: 830,
    photoX: 79,
    photoY: 47,
  },
  {
    id: 'clue-carbonation',
    title: 'Chalk Note by the Cycle Lane',
    sourceLabel: 'Cycle Lane',
    shortSummary: 'Prefers fizzy drinks',
    fullText:
      'Smudged chalk note beside the painted bicycle lane: "Deoms\' Rule #3 — Flat, still drinks are just sad puddle water. Needs proper fizz."',
    x: 1545,
    y: 435,
    photoX: 13,
    photoY: 71,
  },
];

export const CLUE_MAP: Record<string, Clue> = Object.fromEntries(
  CLUES.map((clue) => [clue.id, clue])
);
