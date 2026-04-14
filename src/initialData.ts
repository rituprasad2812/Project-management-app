import { BoardData } from './types';
import { v4 as uuidv4 } from 'uuid';

const card1Id = uuidv4();
const card2Id = uuidv4();
const card3Id = uuidv4();
const card4Id = uuidv4();
const card5Id = uuidv4();

const list1Id = uuidv4();
const list2Id = uuidv4();
const list3Id = uuidv4();

export const INITIAL_DATA: BoardData = {
  cards: {
    [card1Id]: { id: card1Id, title: 'Setup project', description: 'Initialize React app with Vite and Tailwind', labels: ['Engineering'] },
    [card2Id]: { id: card2Id, title: 'Design system', description: 'Create a basic color palette and typography', labels: ['Design'] },
    [card3Id]: { id: card3Id, title: 'Implement DnD', description: 'Integrate @hello-pangea/dnd for drag and drop', labels: ['Engineering'] },
    [card4Id]: { id: card4Id, title: 'User feedback', description: 'Gather feedback from initial testers', labels: ['Product'] },
    [card5Id]: { id: card5Id, title: 'Bug bash', description: 'Fix all minor UI bugs', labels: ['QA'] },
  },
  lists: {
    [list1Id]: {
      id: list1Id,
      title: 'To Do',
      cardIds: [card1Id, card2Id],
    },
    [list2Id]: {
      id: list2Id,
      title: 'In Progress',
      cardIds: [card3Id],
    },
    [list3Id]: {
      id: list3Id,
      title: 'Done',
      cardIds: [card4Id, card5Id],
    },
  },
  listOrder: [list1Id, list2Id, list3Id],
};
