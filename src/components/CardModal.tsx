import React, { useState, useEffect } from 'react';
import { Card, List } from '../types';
import { X, Layout, AlignLeft, Tag, Clock } from 'lucide-react';
import { cn } from '../lib/utils';

interface CardModalProps {
  card: Card | null;
  list: List | null;
  onClose: () => void;
  onUpdate: (card: Card) => void;
}

export const CardModal: React.FC<CardModalProps> = ({
  card,
  list,
  onClose,
  onUpdate,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [labels, setLabels] = useState<string[]>([]);

  useEffect(() => {
    if (card) {
      setTitle(card.title);
      setDescription(card.description || '');
      setLabels(card.labels || []);
    }
  }, [card]);

  if (!card || !list) return null;

  const handleSave = () => {
    onUpdate({
      ...card,
      title,
      description,
      labels,
    });
    onClose();
  };

  const toggleLabel = (label: string) => {
    if (labels.includes(label)) {
      setLabels(labels.filter((l) => l !== label));
    } else {
      setLabels([...labels, label]);
    }
  };

  const availableLabels = ['Engineering', 'Design', 'Product', 'QA', 'Marketing'];

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-slate-50 w-full max-w-2xl rounded-lg shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 hover:bg-slate-200 rounded-full transition-colors z-10"
        >
          <X size={20} className="text-slate-500" />
        </button>

        <div className="flex flex-col md:flex-row h-full max-h-[90vh]">
          {/* Main Content */}
          <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex items-start gap-4 mb-6">
              <Layout className="mt-1 text-slate-500" size={20} />
              <div className="flex-1">
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="text-xl font-bold bg-transparent border-transparent focus:border-blue-500 focus:bg-white w-full px-2 py-1 rounded-md outline-none transition-all"
                />
                <p className="text-sm text-slate-500 mt-1 px-2">
                  in list <span className="underline font-medium">{list.title}</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-8">
              <AlignLeft className="mt-1 text-slate-500" size={20} />
              <div className="flex-1">
                <h3 className="font-semibold text-slate-700 mb-2">Description</h3>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Add a more detailed description..."
                  className="w-full min-h-[120px] p-3 text-sm bg-slate-100 border-none rounded-md focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none shadow-inner"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <button
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-200 rounded transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="px-4 py-2 text-sm font-medium bg-blue-600 text-white hover:bg-blue-700 rounded shadow-md transition-colors"
              >
                Save changes
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full md:w-56 bg-slate-100 p-6 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Tag size={14} />
                <span>Labels</span>
              </div>
              <div className="flex flex-col gap-1.5">
                {availableLabels.map((label) => (
                  <button
                    key={label}
                    onClick={() => toggleLabel(label)}
                    className={cn(
                      'px-3 py-1.5 rounded text-sm text-left font-medium transition-all border-l-4',
                      labels.includes(label)
                        ? 'bg-blue-600 text-white border-blue-800'
                        : 'bg-white text-slate-600 border-transparent hover:bg-slate-200'
                    )}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Clock size={14} />
                <span>Actions</span>
              </div>
              <button className="w-full px-3 py-1.5 rounded text-sm text-left font-medium bg-white text-slate-600 hover:bg-slate-200 transition-colors">
                Archive
              </button>
              <button className="w-full px-3 py-1.5 rounded text-sm text-left font-medium bg-white text-slate-600 hover:bg-slate-200 transition-colors mt-2">
                Copy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
