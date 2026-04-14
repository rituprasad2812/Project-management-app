import React from 'react';
import { Draggable } from '@hello-pangea/dnd';
import { Card as CardType } from '../types';
import { cn } from '../lib/utils';

interface CardProps {
  card: CardType;
  index: number;
  onClick: (card: CardType) => void;
}

export const Card: React.FC<CardProps> = ({ card, index, onClick }) => {
  return (
    <Draggable draggableId={card.id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          onClick={() => onClick(card)}
          className={cn(
            'bg-white p-3 mb-2 rounded shadow-sm border border-slate-200 hover:border-blue-500 transition-colors group relative cursor-pointer',
            snapshot.isDragging && 'shadow-lg rotate-2'
          )}
        >
          {card.labels.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-2">
              {card.labels.map((label, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-blue-100 text-blue-700"
                >
                  {label}
                </span>
              ))}
            </div>
          )}
          <h4 className="text-sm font-medium text-slate-700">{card.title}</h4>
        </div>
      )}
    </Draggable>
  );
};
