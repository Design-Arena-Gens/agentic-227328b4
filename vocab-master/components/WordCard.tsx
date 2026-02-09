'use client';

import { useState } from 'react';
import { Word } from '@/lib/types';
import { Trash2, Edit, RefreshCw } from 'lucide-react';

interface WordCardProps {
  word: Word;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onRegenerate: (id: string) => void;
}

export default function WordCard({ word, onDelete, onEdit, onRegenerate }: WordCardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="relative group">
      <div
        className={`card-flip ${flipped ? 'flipped' : ''}`}
        onClick={() => setFlipped(!flipped)}
      >
        {/* Front */}
        <div className="card-face card-front bg-gradient-to-br from-purple-500 to-pink-500 text-white p-6 rounded-xl shadow-lg cursor-pointer">
          <div className="flex justify-between items-start mb-4">
            <h2 className="text-3xl font-bold">{word.word}</h2>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onRegenerate(word.id);
                }}
                className="bg-white/20 p-2 rounded-lg hover:bg-white/30"
              >
                <RefreshCw size={16} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(word.id);
                }}
                className="bg-white/20 p-2 rounded-lg hover:bg-white/30"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(word.id);
                }}
                className="bg-red-500/50 p-2 rounded-lg hover:bg-red-500/70"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-sm font-semibold mb-1">Synonyms:</p>
              <div className="flex flex-wrap gap-1">
                {word.synonyms.slice(0, 5).map((syn, i) => (
                  <span key={i} className="bg-white/20 px-2 py-1 rounded text-xs">
                    {syn}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-1">Antonyms:</p>
              <div className="flex flex-wrap gap-1">
                {word.antonyms.slice(0, 5).map((ant, i) => (
                  <span key={i} className="bg-white/20 px-2 py-1 rounded text-xs">
                    {ant}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs mt-4 text-center opacity-70">Click to flip 🔄</p>
        </div>

        {/* Back */}
        <div className="card-face card-back bg-gradient-to-br from-blue-500 to-cyan-500 text-white p-6 rounded-xl shadow-lg cursor-pointer">
          <div className="h-full flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold mb-3">🧠 Memory Tricks</h3>

              <div className="space-y-3 text-sm">
                <div className="bg-white/20 p-3 rounded-lg">
                  <p className="font-semibold mb-1">বাংলা Mnemonic:</p>
                  <p className="text-base">{word.bengaliMnemonic}</p>
                </div>

                <div className="bg-white/20 p-3 rounded-lg">
                  <p className="font-semibold mb-1">Explanation:</p>
                  <p>{word.bengaliExplanation}</p>
                </div>

                <div className="bg-white/20 p-3 rounded-lg">
                  <p className="font-semibold mb-1">📖 Story:</p>
                  <p>{word.story}</p>
                </div>
              </div>
            </div>

            <p className="text-xs text-center opacity-70 mt-4">Click to flip back 🔄</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .card-flip {
          position: relative;
          width: 100%;
          height: 400px;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .card-flip.flipped {
          transform: rotateY(180deg);
        }

        .card-face {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
        }

        .card-back {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
