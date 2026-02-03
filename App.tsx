
import React, { useState, useEffect } from 'react';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { LessonPlayer } from './components/LessonPlayer';
import { UserProgress, Lesson } from './types';
import { LESSONS } from './data/content';

const App: React.FC = () => {
  const [progress, setProgress] = useState<UserProgress | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);

  // Load progress from localStorage if exists
  useEffect(() => {
    const saved = localStorage.getItem('leap_progress');
    if (saved) {
      setProgress(JSON.parse(saved));
    }
  }, []);

  const saveProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
    localStorage.setItem('leap_progress', JSON.stringify(newProgress));
  };

  const handleOnboarding = (initialProgress: UserProgress) => {
    saveProgress(initialProgress);
  };

  const handleLessonSelect = (id: string) => {
    const lesson = LESSONS.find(l => l.id === id);
    if (lesson) setActiveLesson(lesson);
  };

  const handleLessonFinish = (xpEarned: number) => {
    if (!progress || !activeLesson) return;

    const newCompleted = progress.completedLessons.includes(activeLesson.id) 
      ? progress.completedLessons 
      : [...progress.completedLessons, activeLesson.id];

    const newProgress: UserProgress = {
      ...progress,
      xp: progress.xp + xpEarned,
      completedLessons: newCompleted,
      level: Math.floor((progress.xp + xpEarned) / 200) + 1
    };

    saveProgress(newProgress);
    setActiveLesson(null);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 3000);
  };

  if (!progress) {
    return <Onboarding onComplete={handleOnboarding} />;
  }

  if (activeLesson) {
    return (
      <LessonPlayer 
        lesson={activeLesson} 
        onFinish={handleLessonFinish} 
        onClose={() => setActiveLesson(null)} 
      />
    );
  }

  return (
    <div className="relative">
      <Dashboard progress={progress} onSelectLesson={handleLessonSelect} />
      
      {showCelebration && (
        <div className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center">
          <div className="bg-white p-8 rounded-3xl shadow-2xl flex flex-col items-center gap-4 animate-bounce">
            <span className="text-6xl">🎉</span>
            <h2 className="text-2xl font-bold text-indigo-600">Great Job!</h2>
            <p className="text-slate-500">You earned massive XP!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
