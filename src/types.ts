export interface Card {
  id: string;
  title: string;
  description: string;
  labels: string[];
}

export interface List {
  id: string;
  title: string;
  cardIds: string[];
}

export interface BoardData {
  cards: { [id: string]: Card };
  lists: { [id: string]: List };
  listOrder: string[];
}
