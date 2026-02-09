'use client';

import { useState, useEffect } from 'react';
import { Word, UserProgress } from '@/lib/types';
import { loadWords, saveWords, loadProgress, updateProgress } from '@/lib/storage';
import { generateCompleteSampleData } from '@/lib/sampleData';
import { generateBengaliMnemonic, generateBengaliExplanation, generateVisualPrompt, generateStory } from '@/lib/aiEngine';
import WordCard from '@/components/WordCard';
import AddWordForm from '@/components/AddWordForm';
import BulkUpload from '@/components/BulkUpload';
import Quiz from '@/components/Quiz';
import QuizComplete from '@/components/QuizComplete';
import Dashboard from '@/components/Dashboard';
import { Plus, Upload, PlayCircle, BookOpen, Search } from 'lucide-react';

export default function Home() {
  const [words, setWords] = useState<Word[]>([]);
  const [progress, setProgress] = useState<UserProgress>({
    totalWords: 0,
    quizzesTaken: 0,
    accuracy: 0,
    streak: 0,
    points: 0,
    level: 1,
    badges: [],
    weakWords: []
  });
  const [showAddForm, setShowAddForm] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [showQuizComplete, setShowQuizComplete] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizAccuracy, setQuizAccuracy] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const loadedWords = loadWords();
    const loadedProgress = loadProgress();

    if (loadedWords.length === 0) {
      const sampleData = generateCompleteSampleData();
      setWords(sampleData);
      saveWords(sampleData);
      updateProgress({ totalWords: sampleData.length });
    } else {
      setWords(loadedWords);
    }

    setProgress(loadedProgress);
  }, []);

  const handleAddWord = (word: Word) => {
    const updated = [...words, word];
    setWords(updated);
    saveWords(updated);
    updateProgress({ totalWords: updated.length });
    setProgress(loadProgress());
    setShowAddForm(false);
  };

  const handleBulkUpload = (newWords: Word[]) => {
    const updated = [...words, ...newWords];
    setWords(updated);
    saveWords(updated);
    updateProgress({ totalWords: updated.length });
    setProgress(loadProgress());
    setShowBulkUpload(false);
  };

  const handleDeleteWord = (id: string) => {
    const updated = words.filter(w => w.id !== id);
    setWords(updated);
    saveWords(updated);
    updateProgress({ totalWords: updated.length });
    setProgress(loadProgress());
  };

  const handleEditWord = (id: string) => {
    alert('Edit feature: Click on word details and modify (feature can be enhanced)');
  };

  const handleRegenerateWord = (id: string) => {
    const word = words.find(w => w.id === id);
    if (!word) return;

    const bengaliMnemonic = generateBengaliMnemonic(word.word, word.synonyms, word.antonyms);
    const bengaliExplanation = generateBengaliExplanation(word.word, word.synonyms, word.antonyms);
    const visualPrompt = generateVisualPrompt(word.word, word.synonyms);
    const story = generateStory(word.word, bengaliMnemonic);

    const updated = words.map(w =>
      w.id === id
        ? { ...w, bengaliMnemonic, bengaliExplanation, visualPrompt, story }
        : w
    );

    setWords(updated);
    saveWords(updated);
  };

  const handleQuizComplete = (score: number, accuracy: number) => {
    setQuizScore(score);
    setQuizAccuracy(accuracy);
    setShowQuiz(false);
    setShowQuizComplete(true);

    const currentProgress = loadProgress();
    updateProgress({
      quizzesTaken: currentProgress.quizzesTaken + 1,
      accuracy: (currentProgress.accuracy + accuracy) / 2,
      points: currentProgress.points + score,
      streak: currentProgress.streak + 1,
    });
    setProgress(loadProgress());
  };

  const filteredWords = words.filter(word =>
    word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
    word.synonyms.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
    word.antonyms.some(a => a.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            📚 Vocab Master
          </h1>
          <p className="text-gray-600 text-lg">
            Master English Words for SSC CGL & Competitive Exams
          </p>
        </header>

        <Dashboard progress={progress} />

        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search words, synonyms, antonyms..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              <Plus size={20} />
              Add Word
            </button>

            <button
              onClick={() => setShowBulkUpload(true)}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              <Upload size={20} />
              Bulk Upload
            </button>

            <button
              onClick={() => words.length >= 3 ? setShowQuiz(true) : alert('Add at least 3 words to start quiz')}
              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-teal-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow"
            >
              <PlayCircle size={20} />
              Start Quiz
            </button>

            <div className="flex items-center gap-2 bg-gray-100 px-6 py-3 rounded-lg">
              <BookOpen size={20} className="text-gray-600" />
              <span className="font-semibold text-gray-700">{words.length} Words</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWords.length > 0 ? (
            filteredWords.map(word => (
              <WordCard
                key={word.id}
                word={word}
                onDelete={handleDeleteWord}
                onEdit={handleEditWord}
                onRegenerate={handleRegenerateWord}
              />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">
                {searchQuery ? 'No words found' : 'No words yet. Add your first word!'}
              </p>
            </div>
          )}
        </div>
      </div>

      {showAddForm && (
        <AddWordForm
          onAdd={handleAddWord}
          onClose={() => setShowAddForm(false)}
        />
      )}

      {showBulkUpload && (
        <BulkUpload
          onUpload={handleBulkUpload}
          onClose={() => setShowBulkUpload(false)}
        />
      )}

      {showQuiz && (
        <Quiz
          words={words}
          onClose={() => setShowQuiz(false)}
          onComplete={handleQuizComplete}
        />
      )}

      {showQuizComplete && (
        <QuizComplete
          score={quizScore}
          accuracy={quizAccuracy}
          totalQuestions={10}
          onClose={() => setShowQuizComplete(false)}
          onRetry={() => {
            setShowQuizComplete(false);
            setShowQuiz(true);
          }}
        />
      )}
    </div>
  );
}
