'use client';

import { UserProgress } from '@/lib/types';
import { Trophy, Target, Flame, Award } from 'lucide-react';

interface DashboardProps {
  progress: UserProgress;
}

export default function Dashboard({ progress }: DashboardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <Trophy size={32} />
          <span className="text-3xl font-bold">{progress.points}</span>
        </div>
        <p className="text-sm opacity-90">Total Points</p>
      </div>

      <div className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <Target size={32} />
          <span className="text-3xl font-bold">{progress.accuracy.toFixed(0)}%</span>
        </div>
        <p className="text-sm opacity-90">Accuracy</p>
      </div>

      <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <Flame size={32} />
          <span className="text-3xl font-bold">{progress.streak}</span>
        </div>
        <p className="text-sm opacity-90">Day Streak</p>
      </div>

      <div className="bg-gradient-to-br from-green-500 to-teal-500 text-white rounded-xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-2">
          <Award size={32} />
          <span className="text-3xl font-bold">Level {progress.level}</span>
        </div>
        <p className="text-sm opacity-90">Current Level</p>
      </div>
    </div>
  );
}
