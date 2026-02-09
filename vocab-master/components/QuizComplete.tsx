'use client';

import { Trophy, Star, TrendingUp } from 'lucide-react';

interface QuizCompleteProps {
  score: number;
  accuracy: number;
  totalQuestions: number;
  onClose: () => void;
  onRetry: () => void;
}

export default function QuizComplete({
  score,
  accuracy,
  totalQuestions,
  onClose,
  onRetry,
}: QuizCompleteProps) {
  const getMessage = () => {
    if (accuracy >= 90) return { text: 'Outstanding! 🏆', color: 'text-yellow-500' };
    if (accuracy >= 75) return { text: 'Excellent Work! 🌟', color: 'text-green-500' };
    if (accuracy >= 60) return { text: 'Good Job! 👍', color: 'text-blue-500' };
    if (accuracy >= 40) return { text: 'Keep Practicing! 💪', color: 'text-orange-500' };
    return { text: 'Try Again! 📚', color: 'text-red-500' };
  };

  const message = getMessage();

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-8 max-w-md w-full text-center">
        <div className="mb-6">
          <Trophy size={80} className="mx-auto text-yellow-500 mb-4" />
          <h2 className={`text-3xl font-bold mb-2 ${message.color}`}>
            {message.text}
          </h2>
          <p className="text-gray-600">Quiz Completed!</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-lg p-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Star className="text-purple-500" size={20} />
              <span className="text-sm text-gray-600">Score</span>
            </div>
            <p className="text-4xl font-bold text-purple-600">{score}</p>
          </div>

          <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-lg p-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <TrendingUp className="text-blue-500" size={20} />
              <span className="text-sm text-gray-600">Accuracy</span>
            </div>
            <p className="text-4xl font-bold text-blue-600">{accuracy.toFixed(1)}%</p>
          </div>

          <div className="text-sm text-gray-600">
            Answered {totalQuestions} questions
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg"
          >
            Try Another Quiz 🎯
          </button>
          <button
            onClick={onClose}
            className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
