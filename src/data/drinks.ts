import { Drink, DrinkProperty } from '../types/game';

/**
 * Deoms' hidden preferred combination.
 * A drink must possess all three properties to win the game.
 */
export const TARGET_PROPERTIES: readonly DrinkProperty[] = ['Cold', 'Fruity', 'Fizzy'];

export const DRINKS: Drink[] = [
  {
    id: 'tropical-fizz',
    name: 'Tropical Fizz',
    properties: ['Cold', 'Fizzy', 'Fruity', 'Sweet'],
    description: 'Bright yellow Belgian-import 50cl tall can. Aggressive mango fizz.',
    container: 'can',
    primaryColor: '#EAB308',
    secondaryColor: '#B91C1C',
    accentColor: '#FEF9C3',
    volumeLabel: '50 CL',
    originNote: 'BRUXELLES SUD',
    initialX: 1345,
    initialY: 252,
    locationLabel: 'Night Shop Fridge #3',
  },
  {
    id: 'ghent-tonic',
    name: 'Ghent Tonic',
    properties: ['Cold', 'Fizzy', 'Bitter', 'Citrus'],
    description: 'Brushed silver & gold slim can. Sharp quinine bitterness.',
    container: 'slim-can',
    primaryColor: '#D6D8DC',
    secondaryColor: '#CA8A04',
    accentColor: '#162032',
    volumeLabel: '25 CL',
    originNote: 'EXTRA DRY QUININE',
    initialX: 1065,
    initialY: 252,
    locationLabel: 'Night Shop Fridge #1',
  },
  {
    id: 'flanders-berry',
    name: 'Flanders Berry Still',
    properties: ['Cold', 'Still', 'Fruity', 'Sweet'],
    description: 'Heavy amber glass bottle with magenta berry paper label. Zero carbonation.',
    container: 'bottle',
    primaryColor: '#BE185D',
    secondaryColor: '#4A044E',
    accentColor: '#FBCFE8',
    volumeLabel: '33 CL',
    originNote: 'NON-SPARKLING PRESS',
    initialX: 1205,
    initialY: 252,
    locationLabel: 'Night Shop Fridge #2',
  },
  {
    id: 'warm-cherry-fizz',
    name: 'Sunbaked Cherry Pop',
    properties: ['Warm', 'Fizzy', 'Fruity', 'Sweet'],
    description: 'Red 33cl soda can pulled off the sunlit shop counter. Lukewarm and fizzy.',
    container: 'can',
    primaryColor: '#DC2626',
    secondaryColor: '#7F1D1D',
    accentColor: '#FEE2E2',
    volumeLabel: '33 CL',
    originNote: 'SHELF TEMPERATURE',
    initialX: 625,
    initialY: 248,
    locationLabel: 'Night Shop Counter',
  },
  {
    id: 'atomium-espresso',
    name: 'Atomium Espresso',
    properties: ['Warm', 'Still', 'Bitter'],
    description: 'Squat copper-and-black steel coffee tin. Hot, flat, deeply bitter.',
    container: 'thermos',
    primaryColor: '#7C2D12',
    secondaryColor: '#111827',
    accentColor: '#FDE68A',
    volumeLabel: '18 CL',
    originNote: 'SELF-HEATING TIN',
    initialX: 930,
    initialY: 248,
    locationLabel: 'Night Shop Heater',
  },
  {
    id: 'cobble-bitter',
    name: 'Cobble Bitter',
    properties: ['Cold', 'Still', 'Bitter'],
    description: 'Matte forest-green European apéritif can. Cold, flat, unapologetically bitter.',
    container: 'slim-can',
    primaryColor: '#166534',
    secondaryColor: '#F3F0E8',
    accentColor: '#111111',
    volumeLabel: '25 CL',
    originNote: 'HERBAL INFUSION',
    initialX: 660,
    initialY: 915,
    locationLabel: 'Street Bin Shelf',
  },
];

export const DRINK_MAP: Record<string, Drink> = Object.fromEntries(
  DRINKS.map((drink) => [drink.id, drink])
);

export interface DrinkEvaluation {
  isMatch: boolean;
  matchedCount: number;
  matchedProperties: DrinkProperty[];
  missingProperties: DrinkProperty[];
  isWarm: boolean;
  isBitter: boolean;
  isStill: boolean;
}

/**
 * Evaluates a drink against Deoms' hidden preference (Cold + Fruity + Fizzy).
 */
export function evaluateDrinkProperties(drink: Drink): DrinkEvaluation {
  const matchedProperties = TARGET_PROPERTIES.filter((prop) =>
    drink.properties.includes(prop)
  );
  const missingProperties = TARGET_PROPERTIES.filter(
    (prop) => !drink.properties.includes(prop)
  );

  return {
    isMatch: matchedProperties.length === TARGET_PROPERTIES.length,
    matchedCount: matchedProperties.length,
    matchedProperties,
    missingProperties,
    isWarm: drink.properties.includes('Warm'),
    isBitter: drink.properties.includes('Bitter'),
    isStill: drink.properties.includes('Still'),
  };
}
