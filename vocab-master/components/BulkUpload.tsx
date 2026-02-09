'use client';

import { useState } from 'react';
import { Word } from '@/lib/types';
import { generateBengaliMnemonic, generateBengaliExplanation, generateVisualPrompt, generateStory } from '@/lib/aiEngine';
import { X, Upload } from 'lucide-react';
import Papa from 'papaparse';

interface BulkUploadProps {
  onUpload: (words: Word[]) => void;
  onClose: () => void;
}

export default function BulkUpload({ onUpload, onClose }: BulkUploadProps) {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'paste' | 'csv'>('paste');

  const handlePasteUpload = () => {
    const lines = text.split('\n').filter(line => line.trim());
    const words: Word[] = [];

    for (const line of lines) {
      const parts = line.split('|').map(p => p.trim());
      if (parts.length >= 3) {
        const [word, syns, ants] = parts;
        const synArray = syns.split(',').map(s => s.trim()).filter(Boolean);
        const antArray = ants.split(',').map(s => s.trim()).filter(Boolean);

        const bengaliMnemonic = generateBengaliMnemonic(word, synArray, antArray);
        const bengaliExplanation = generateBengaliExplanation(word, synArray, antArray);
        const visualPrompt = generateVisualPrompt(word, synArray);
        const story = generateStory(word, bengaliMnemonic);

        words.push({
          id: `word-${Date.now()}-${Math.random()}`,
          word: word.toUpperCase(),
          synonyms: synArray,
          antonyms: antArray,
          bengaliMnemonic,
          bengaliExplanation,
          visualPrompt,
          story,
          createdAt: new Date(),
        });
      }
    }

    if (words.length > 0) {
      onUpload(words);
    } else {
      alert('No valid words found. Format: Word | Synonym1, Synonym2 | Antonym1, Antonym2');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      complete: (results) => {
        const words: Word[] = [];

        for (const row of results.data as any[]) {
          if (row.word && row.synonyms && row.antonyms) {
            const synArray = row.synonyms.split(',').map((s: string) => s.trim()).filter(Boolean);
            const antArray = row.antonyms.split(',').map((s: string) => s.trim()).filter(Boolean);

            const bengaliMnemonic = generateBengaliMnemonic(row.word, synArray, antArray);
            const bengaliExplanation = generateBengaliExplanation(row.word, synArray, antArray);
            const visualPrompt = generateVisualPrompt(row.word, synArray);
            const story = generateStory(row.word, bengaliMnemonic);

            words.push({
              id: `word-${Date.now()}-${Math.random()}`,
              word: row.word.toUpperCase(),
              synonyms: synArray,
              antonyms: antArray,
              bengaliMnemonic,
              bengaliExplanation,
              visualPrompt,
              story,
              createdAt: new Date(),
            });
          }
        }

        if (words.length > 0) {
          onUpload(words);
        } else {
          alert('No valid words found in CSV');
        }
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Bulk Upload</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setMode('paste')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              mode === 'paste'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Paste Text
          </button>
          <button
            onClick={() => setMode('csv')}
            className={`px-4 py-2 rounded-lg font-semibold ${
              mode === 'csv'
                ? 'bg-purple-500 text-white'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Upload CSV
          </button>
        </div>

        {mode === 'paste' ? (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800 font-semibold">Format:</p>
              <code className="text-xs text-yellow-700">
                Word | Synonym1, Synonym2 | Antonym1, Antonym2
              </code>
              <p className="text-xs text-yellow-700 mt-2">
                Example: AMASS | Gather, Collect | Scatter, Disperse
              </p>
            </div>

            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="AMASS | Gather, Collect, Accumulate | Scatter, Disperse, Waste"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              rows={10}
            />

            <button
              onClick={handlePasteUpload}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg"
            >
              Upload Words 🚀
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
              <p className="text-sm text-yellow-800 font-semibold">CSV Format:</p>
              <code className="text-xs text-yellow-700">
                word,synonyms,antonyms
              </code>
              <p className="text-xs text-yellow-700 mt-2">
                Example: AMASS,"Gather,Collect","Scatter,Disperse"
              </p>
            </div>

            <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-8 cursor-pointer hover:border-purple-500 transition-colors">
              <Upload size={48} className="text-gray-400 mb-2" />
              <span className="text-sm text-gray-600 mb-2">Click to upload CSV</span>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full mt-4 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
