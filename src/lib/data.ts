import type { Deck } from './types';

export const decks: Deck[] = [
  {
    id: 'deck-1',
    name: 'JavaScript Fundamentals',
    cards: [
      { id: 'card-1-1', front: 'What is a closure?', back: 'A function that remembers its outer variables and can access them.', status: 'learning' },
      { id: 'card-1-2', front: 'What are promises?', back: 'An object representing the eventual completion or failure of an asynchronous operation.', status: 'mastered' },
      { id: 'card-1-3', front: 'What is the difference between `==` and `===`?', back: '`==` performs type coercion, while `===` checks for both value and type equality.', status: 'new' },
      { id: 'card-1-4', front: 'What does the `this` keyword refer to?', back: 'It refers to the object from which the function was called.', status: 'learning' },
    ],
  },
  {
    id: 'deck-2',
    name: 'React Hooks',
    cards: [
      { id: 'card-2-1', front: 'What is `useState`?', back: 'A Hook that lets you add React state to function components.', status: 'mastered' },
      { id: 'card-2-2', front: 'What is `useEffect`?', back: 'A Hook that lets you perform side effects in function components.', status: 'mastered' },
      { id: 'card-2-3', front: 'When does `useEffect` run?', back: 'By default, it runs after every render, but you can control it with a dependency array.', status: 'learning' },
    ],
  },
  {
    id: 'deck-3',
    name: 'World Capitals',
    cards: [
      { id: 'card-3-1', front: 'Japan', back: 'Tokyo', status: 'new' },
      { id: 'card-3-2', front: 'Canada', back: 'Ottawa', status: 'new' },
      { id: 'card-3-3', front: 'Australia', back: 'Canberra', status: 'new' },
      { id: 'card-3-4', front: 'Brazil', back: 'Brasília', status: 'new' },
      { id: 'card-3-5', front: 'Nigeria', back: 'Abuja', status: 'new' },
    ],
  },
];
