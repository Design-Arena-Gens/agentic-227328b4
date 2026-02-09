'use client';

import { useState, useEffect } from 'react';
import { Word } from '@/lib/types';
import { generateQuizQuestions } from '@/lib/aiEngine';
import { X, CheckCircle, XCircle, Trophy } from 'lucide-react';

interface QuizProps {
  words: Word[];
  onClose: () => void;
  onComplete: (score: number, accuracy: number) => void;
}

export default function Quiz({ words, onClose, onComplete }: QuizProps) {
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    const quizQuestions = generateQuizQuestions(words);
    const shuffled = quizQuestions.sort(() => Math.random() - 0.5).slice(0, 10);
    setQuestions(shuffled);
  }, [words]);

  useEffect(() => {
    if (answered || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleTimeout();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, answered, questions]);

  const handleTimeout = () => {
    setAnswered(true);
    setShowExplanation(true);
  };

  const handleAnswer = (answer: string) => {
    if (answered) return;

    setSelectedAnswer(answer);
    setAnswered(true);

    const isCorrect = answer === questions[currentIndex].correctAnswer;
    if (isCorrect) {
      setScore(score + 10);
    }

    setTimeout(() => {
      setShowExplanation(true);
    }, 500);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setAnswered(false);
      setSelectedAnswer('');
      setShowExplanation(false);
      setTimeLeft(30);
    } else {
      const accuracy = (score / (questions.length * 10)) * 100;
      onComplete(score, accuracy);
    }
  };

  if (questions.length === 0) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-8">
          <p>Loading quiz...</p>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl p-6 max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-800">
              SSC CGL Style Quiz 📝
            </h2>
            <div className="flex items-center gap-2">
              <Trophy className="text-yellow-500" size={20} />
              <span className="font-bold text-lg">{score}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Question {currentIndex + 1} / {questions.length}</span>
            <span className={`font-bold ${timeLeft <= 5 ? 'text-red-500' : 'text-gray-800'}`}>
              ⏱️ {timeLeft}s
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              {currentQuestion.type.toUpperCase()}
            </span>
            <span className="text-gray-600 text-sm">
              Word: <strong>{currentQuestion.word}</strong>
            </span>
          </div>
          <h3 className="text-xl font-bold text-gray-800">
            {currentQuestion.question}
          </h3>
        </div>

        <div className="space-y-3 mb-6">
          {currentQuestion.options.map((option: string, index: number) => {
            let bgColor = 'bg-white hover:bg-gray-50';
            let borderColor = 'border-gray-300';
            let icon = null;

            if (answered) {
              if (option === currentQuestion.correctAnswer) {
                bgColor = 'bg-green-100';
                borderColor = 'border-green-500';
                icon = <CheckCircle className="text-green-500" size={24} />;
              } else if (option === selectedAnswer) {
                bgColor = 'bg-red-100';
                borderColor = 'border-red-500';
                icon = <XCircle className="text-red-500" size={24} />;
              }
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                disabled={answered}
                className={`w-full p-4 border-2 ${borderColor} ${bgColor} rounded-lg text-left font-semibold transition-all flex justify-between items-center ${
                  !answered ? 'cursor-pointer' : 'cursor-not-allowed'
                }`}
              >
                <span>{option}</span>
                {icon}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div className={`p-4 rounded-lg mb-4 ${isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <p className={`font-bold mb-2 ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
              {isCorrect ? '✅ Correct!' : '❌ Wrong!'}
            </p>
            <p className="text-sm text-gray-700">{currentQuestion.explanation}</p>
          </div>
        )}

        {answered && (
          <button
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-lg font-semibold hover:shadow-lg"
          >
            {currentIndex < questions.length - 1 ? 'Next Question →' : 'Finish Quiz 🎉'}
          </button>
        )}
      </div>
    </div>
  );
}
