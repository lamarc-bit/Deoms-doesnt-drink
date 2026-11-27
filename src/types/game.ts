export type GameScreen = 'start' | 'playing' | 'won';

export type Direction = 'up' | 'down' | 'left' | 'right';

export type DrinkProperty =
  | 'Cold'
  | 'Warm'
  | 'Fizzy'
  | 'Still'
  | 'Fruity'
  | 'Bitter'
  | 'Sweet'
  | 'Citrus';

export type ContainerShape = 'can' | 'slim-can' | 'bottle' | 'thermos';

export interface Drink {
  id: string;
  name: string;
  properties: DrinkProperty[];
  description: string;
  container: ContainerShape;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  volumeLabel: string;
  originNote: string;
  initialX: number;
  initialY: number;
  locationLabel: string;
}

export interface WorldDrinkSpot {
  spotId: string;
  x: number;
  y: number;
  drinkId: string | null;
}

export interface Clue {
  id: string;
  title: string;
  sourceLabel: string;
  shortSummary: string;
  fullText: string;
  x: number;
  y: number;
  photoX: number;
  photoY: number;
}

export interface DeomsToken {
  id: string;
  label: string;
  x: number;
  y: number;
  photoX: number;
  photoY: number;
}

export interface RectCollider {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  kind:
    | 'wall'
    | 'building'
    | 'hedge'
    | 'bench'
    | 'table'
    | 'vending'
    | 'cooler'
    | 'counter'
    | 'tree'
    | 'bike-rack'
    | 'bin'
    | 'planter'
    | 'lamp'
    | 'deoms'
    | 'sign'
    | 'car';
  label?: string;
}

export interface PlayerState {
  x: number;
  y: number;
  radius: number;
  dir: Direction;
  isMoving: boolean;
  walkPhase: number;
}

export type DialogueSpeaker = 'Deoms' | 'Clue' | 'Note';

export type DeomsMood =
  | 'unimpressed'
  | 'suspicious'
  | 'disgusted'
  | 'interested'
  | 'impressed';

export interface DialogueState {
  speaker: DialogueSpeaker;
  title: string;
  lines: string[];
  currentLineIndex: number;
  mood?: DeomsMood;
  outburst?: string;
  triggersWinOnClose?: boolean;
  clueId?: string;
}

export type ReactionStage =
  | 'idle'
  | 'normal-pause'
  | 'normal-spoken'
  | 'bad-beat1'
  | 'bad-beat2'
  | 'very-bad'
  | 'partial-zoom'
  | 'partial-spoken'
  | 'almost-zoom'
  | 'almost-spoken'
  | 'win-approach'
  | 'win-hold'
  | 'win-fine'
  | 'win-onesip'
  | 'win-celebrate';

export interface DrinkHistoryEntry {
  attemptNumber: number;
  drinkId: string;
  drinkName: string;
  properties: DrinkProperty[];
  reactionText: string;
  outcome: 'wrong' | 'partial' | 'accepted';
}

export type InteractableTarget =
  | {
      type: 'deoms';
      x: number;
      y: number;
      prompt: string;
    }
  | {
      type: 'drink';
      spotId: string;
      drinkId: string;
      x: number;
      y: number;
      prompt: string;
    }
  | {
      type: 'clue';
      clueId: string;
      x: number;
      y: number;
      prompt: string;
    }
  | {
      type: 'token';
      tokenId: string;
      x: number;
      y: number;
      prompt: string;
    };
