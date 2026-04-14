import React, { useState } from 'react';
import { Droppable, Draggable } from '@hello-pangea/dnd';
import { List as ListType, Card as CardType } from '../types';
import { Card } from './Card';
import { Plus, X, MoreHorizontal } from 'lucide-react';

interface ListProps {
  list: ListType;
  cards: CardType[];
  index: number;
  onAddCard: (listId: string, title: string) => void;
  onCardClick: (card: CardType) => void;
  onDeleteList: (listId: string) => void;
}

export const List: React.FC<ListProps> = ({
  list,
  cards,
  index,
  onAddCard,
  onCardClick,
  onDeleteList,
}) => {
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');

  const handleAddCard = () => {
    if (newCardTitle.trim()) {
      onAddCard(list.id, newCardTitle.trim());
      setNewCardTitle('');
      setIsAddingCard(false);
    }
  };

  return (
    <Draggable draggableId={list.id} index={index}>
      {(provided) => (
        <div
          {...provided.draggableProps}
          ref={provided.innerRef}
          className="w-[272px] mx-2 flex-shrink-0"
        >
          <div
            {...provided.dragHandleProps}
            className="bg-slate-100 rounded-lg flex flex-col max-h-full shadow-sm"
          >
            <div className="p-3 flex items-center justify-between">
              <h3 className="font-semibold text-sm text-slate-700 px-1">
                {list.title}
              </h3>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onDeleteList(list.id)}
                  className="p-1 hover:bg-slate-200 rounded text-slate-500"
                >
                  <X size={16} />
                </button>
                <button className="p-1 hover:bg-slate-200 rounded text-slate-500">
                  <MoreHorizontal size={16} />
                </button>
              </div>
            </div>

            <Droppable droppableId={list.id} type="card">
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`px-2 flex-grow overflow-y-auto min-h-[10px] pb-1 transition-colors ${
                    snapshot.isDraggingOver ? 'bg-slate-200' : ''
                  }`}
                >
                  {cards.map((card, index) => (
                    <Card
                      key={card.id}
                      card={card}
                      index={index}
                      onClick={onCardClick}
                    />
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>

            <div className="p-2">
              {isAddingCard ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    autoFocus
                    className="w-full p-2 text-sm border-2 border-blue-500 rounded-md focus:outline-none resize-none shadow-sm"
                    placeholder="Enter a title for this card..."
                    rows={3}
                    value={newCardTitle}
                    onChange={(e) => setNewCardTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleAddCard();
                      }
                    }}
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleAddCard}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors"
                    >
                      Add card
                    </button>
                    <button
                      onClick={() => setIsAddingCard(false)}
                      className="text-slate-600 hover:bg-slate-200 p-1.5 rounded transition-colors"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsAddingCard(true)}
                  className="flex items-center gap-2 w-full p-2 text-slate-600 hover:bg-slate-200 hover:text-slate-800 rounded-md transition-colors text-sm font-medium"
                >
                  <Plus size={16} />
                  <span>Add a card</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </Draggable>
  );
};
