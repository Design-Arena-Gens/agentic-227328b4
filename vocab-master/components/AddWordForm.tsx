'use client';

import { useState } from 'react';
import { Word } from '@/lib/types';
import { generateBengaliMnemonic, generateBengaliExplanation, generateVisualPrompt, generateStory } from '@/lib/aiEngine';
import { X } from 'lucide-react';

interface AddWordFormProps {
  onAdd: (word: Word) => void;
  onClose: () => void;
}

export default function AddWordForm({ onAdd, onClose }: AddWordFormProps) {
  const [word, setWord] = useState('');
  const [synonyms, setSynonyms] = useState('');
  const [antonyms, setAntonyms] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!word || !synonyms || !antonyms) {
      alert('Please fill all fields');
      return;
    }

    const synArray = synonyms.split(',').map(s => s.trim()).filter(Boolean);
    const antArray = antonyms.split(',').map(s => s.trim()).filter(Boolean);

    const bengaliMnemonic = generateBengaliMnemonic(word, synArray, antArray);
    const bengaliExplanation = generateBengaliExplanation(word, synArray, antArray);
    const visualPrompt = generateVisualPrompt(word, synArray);
    const story = generateStory(word, bengaliMnemonic);

    const newWord: Word = {
      id: `word-${Date.now()}`,
      word: word.toUpperCase(),
      synonyms: synArray,
      antonyms: antArray,
      bengaliMnemonic,
      bengaliExplanation,
      visualPrompt,
      story,
      createdAt: new Date(),
    };

    onAdd(newWord);
    setWord('');
    setSynonyms('');
    setAntonyms('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Add New Word</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Word *
            </label>
            <input
              type="text"
              value={word}
              onChange={(e) => setWord(e.target.value)}
              placeholder="e.g., AMASS"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Synonyms * (comma separated)
            </label>
            <textarea
              value={synonyms}
              onChange={(e) => setSynonyms(e.target.value)}
              placeholder="e.g., Gather, Collect, Accumulate, Hoard"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Antonyms * (comma separated)
            </label>
            <textarea
              value={antonyms}
              onChange={(e) => setAntonyms(e.target.value)}
              placeholder="e.g., Scatter, Disperse, Waste, Dissipate"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              rows={3}
              required
            />
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800">
              ✨ AI will automatically generate:
            </p>
            <ul className="text-xs text-blue-700 mt-2 space-y-1 ml-4">
              <li>• Bengali mnemonic trick</li>
              <li>• Bengali explanation</li>
              <li>• Visual illustration prompt</li>
              <li>• Memory story (Bangla + English)</li>
            </ul>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              Add Word 🚀
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
