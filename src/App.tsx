import React, { useState } from 'react';
import { DragDropContext, Droppable, DropResult } from '@hello-pangea/dnd';
import { v4 as uuidv4 } from 'uuid';
import { INITIAL_DATA } from './initialData';
import { BoardData, Card, List as ListType } from './types';
import { List } from './components/List';
import { CardModal } from './components/CardModal';
import { Plus, X, Layout } from 'lucide-react';

const App: React.FC = () => {
  const [data, setData] = useState<BoardData>(INITIAL_DATA);
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [isAddingList, setIsAddingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');

  const onDragEnd = (result: DropResult) => {
    const { destination, source, draggableId, type } = result;

    if (!destination) return;

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    // Moving columns
    if (type === 'list') {
      const newListOrder = Array.from(data.listOrder);
      newListOrder.splice(source.index, 1);
      newListOrder.splice(destination.index, 0, draggableId);

      setData({
        ...data,
        listOrder: newListOrder,
      });
      return;
    }

    // Moving cards
    const startList = data.lists[source.droppableId];
    const finishList = data.lists[destination.droppableId];

    // Same list
    if (startList === finishList) {
      const newCardIds = Array.from(startList.cardIds);
      newCardIds.splice(source.index, 1);
      newCardIds.splice(destination.index, 0, draggableId);

      const newList = {
        ...startList,
        cardIds: newCardIds,
      };

      setData({
        ...data,
        lists: {
          ...data.lists,
          [newList.id]: newList,
        },
      });
      return;
    }

    // Different list
    const startCardIds = Array.from(startList.cardIds);
    startCardIds.splice(source.index, 1);
    const newStart = {
      ...startList,
      cardIds: startCardIds,
    };

    const finishCardIds = Array.from(finishList.cardIds);
    finishCardIds.splice(destination.index, 0, draggableId);
    const newFinish = {
      ...finishList,
      cardIds: finishCardIds,
    };

    setData({
      ...data,
      lists: {
        ...data.lists,
        [newStart.id]: newStart,
        [newFinish.id]: newFinish,
      },
    });
  };

  const handleAddCard = (listId: string, title: string) => {
    const newCardId = uuidv4();
    const newCard: Card = {
      id: newCardId,
      title,
      description: '',
      labels: [],
    };

    const list = data.lists[listId];
    const newCardIds = [...list.cardIds, newCardId];

    setData({
      ...data,
      cards: {
        ...data.cards,
        [newCardId]: newCard,
      },
      lists: {
        ...data.lists,
        [listId]: {
          ...list,
          cardIds: newCardIds,
        },
      },
    });
  };

  const handleUpdateCard = (updatedCard: Card) => {
    setData({
      ...data,
      cards: {
        ...data.cards,
        [updatedCard.id]: updatedCard,
      },
    });
  };

  const handleAddList = () => {
    if (newListTitle.trim()) {
      const newListId = uuidv4();
      const newList: ListType = {
        id: newListId,
        title: newListTitle.trim(),
        cardIds: [],
      };

      setData({
        ...data,
        lists: {
          ...data.lists,
          [newListId]: newList,
        },
        listOrder: [...data.listOrder, newListId],
      });
      setNewListTitle('');
      setIsAddingList(false);
    }
  };

  const handleDeleteList = (listId: string) => {
    const newListOrder = data.listOrder.filter((id) => id !== listId);
    const newLists = { ...data.lists };
    delete newLists[listId];
    
    setData({
      ...data,
      lists: newLists,
      listOrder: newListOrder,
    });
  };

  const selectedCard = selectedCardId ? data.cards[selectedCardId] : null;
  const selectedList = selectedCardId
    ? Object.values(data.lists).find((l) => l.cardIds.includes(selectedCardId)) || null
    : null;

  return (
    <div className="h-screen flex flex-col bg-sky-700">
      {/* Header */}
      <header className="h-12 flex items-center px-4 bg-sky-800/50 backdrop-blur-md border-b border-white/10 shrink-0">
        <div className="flex items-center gap-2 text-white/90">
          <Layout size={20} className="text-white" />
          <h1 className="font-bold text-lg tracking-tight">Trello Clone</h1>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-linear-to-tr from-orange-400 to-pink-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
            JD
          </div>
        </div>
      </header>

      {/* Main Board */}
      <main className="flex-1 overflow-x-auto overflow-y-hidden p-4 custom-scrollbar">
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable
            droppableId="all-lists"
            direction="horizontal"
            type="list"
          >
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="flex h-full items-start"
              >
                {data.listOrder.map((listId, index) => {
                  const list = data.lists[listId];
                  const cards = list.cardIds.map((cardId) => data.cards[cardId]);

                  return (
                    <List
                      key={list.id}
                      list={list}
                      cards={cards}
                      index={index}
                      onAddCard={handleAddCard}
                      onCardClick={(card) => setSelectedCardId(card.id)}
                      onDeleteList={handleDeleteList}
                    />
                  );
                })}
                {provided.placeholder}

                {/* Add List Section */}
                <div className="w-[272px] mx-2 shrink-0">
                  {isAddingList ? (
                    <div className="bg-slate-100 rounded-lg p-2 shadow-lg">
                      <input
                        autoFocus
                        type="text"
                        placeholder="Enter list title..."
                        className="w-full p-2 text-sm border-2 border-blue-500 rounded-md focus:outline-none shadow-inner"
                        value={newListTitle}
                        onChange={(e) => setNewListTitle(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddList();
                          if (e.key === 'Escape') setIsAddingList(false);
                        }}
                      />
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={handleAddList}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded text-sm font-medium transition-colors"
                        >
                          Add list
                        </button>
                        <button
                          onClick={() => setIsAddingList(false)}
                          className="text-slate-600 hover:bg-slate-200 p-1.5 rounded transition-colors"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setIsAddingList(true)}
                      className="w-full flex items-center gap-2 p-3 bg-white/20 hover:bg-white/30 text-white rounded-lg transition-all font-medium backdrop-blur-sm border border-white/10"
                    >
                      <Plus size={18} />
                      <span>Add another list</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </main>

      {/* Card Detail Modal */}
      {selectedCard && (
        <CardModal
          card={selectedCard}
          list={selectedList}
          onClose={() => setSelectedCardId(null)}
          onUpdate={handleUpdateCard}
        />
      )}
    </div>
  );
};

export default App;
