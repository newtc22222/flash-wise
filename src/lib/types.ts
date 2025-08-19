export type CardStatus = 'new' | 'learning' | 'mastered';

export interface Card {
  id: string;
  front: string;
  back:string;
  status: CardStatus;
}

export interface Deck {
  id: string;
  name: string;
  cards: Card[];
}
