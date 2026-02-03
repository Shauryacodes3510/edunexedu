
import React from 'react';
import { UserProgress, Subject } from '../types';
import { LESSONS } from '../data/content';
import { Mascot } from './Mascot';

interface DashboardProps {
  progress: UserProgress;
  onSelectLesson: (lessonId: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ progress, onSelectLesson }) => {
  const getSubjectColor = (s: Subject) => {
    switch(s) {
      case Subject.MATH: return 'bg-blue-500';
      case Subject.PHYSICS: return 'bg-purple-500';
      case Subject.CHEMISTRY: return 'bg-pink-500';
      case Subject.BIOLOGY: return 'bg-emerald-500';
      default: return 'bg-indigo-500';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Top Bar */}
      <header className="bg-white border-b sticky top-0 z-10 p-4">
        <div className="max-w-4xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Mascot size="sm" />
            <span className="text-xl font-bold text-indigo-600">Leap</span>
          </div>
          <div className="flex gap-4 items-center">
             <div className="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full border border-orange-100">
               <span className="text-orange-500">🔥</span>
               <span className="font-bold text-orange-700">{progress.streak}</span>
             </div>
             <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
               <span className="text-blue-500">⭐</span>
               <span className="font-bold text-blue-700">{progress.xp} XP</span>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-8">
        {/* Profile Card */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 rounded-3xl p-6 text-white mb-8 shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-1">Hi, Scholar! 👋</h2>
            <p className="opacity-80">You're on Level {progress.level}. Keep pushing!</p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {progress.weakSubjects.map(s => (
                <span key={s} className="px-3 py-1 bg-white/20 rounded-full text-xs font-semibold backdrop-blur-sm">
                  🎯 Focus on {s}
                </span>
              ))}
            </div>
          </div>
          <div className="absolute right-0 top-0 bottom-0 flex items-center opacity-10 transform translate-x-10">
            <Mascot size="lg" />
          </div>
        </div>

        <section className="space-y-8">
          <h3 className="text-xl font-bold text-slate-800">Your Learning Path</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {LESSONS.map((lesson) => (
              <div 
                key={lesson.id}
                onClick={() => onSelectLesson(lesson.id)}
                className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer group border-b-4 border-slate-200 active:translate-y-1 active:border-b-0"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg ${getSubjectColor(lesson.subject)}`}>
                    {lesson.subject === Subject.MATH ? '📐' : '💡'}
                  </div>
                  <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
                    +{lesson.xpReward} XP
                  </div>
                </div>
                <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">{lesson.chapter}</h4>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{lesson.title}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                        <img src={`https://picsum.photos/seed/${lesson.id}${i}/24/24`} alt="user" />
                      </div>
                    ))}
                    <span className="pl-4 text-xs text-slate-400 font-medium">1.2k learners</span>
                  </div>
                  {progress.completedLessons.includes(lesson.id) ? (
                    <div className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                      Completed
                    </div>
                  ) : (
                    <button className="bg-indigo-100 text-indigo-600 px-4 py-1 rounded-full text-xs font-bold hover:bg-indigo-600 hover:text-white transition-all">
                      Start
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-around items-center">
        <button className="flex flex-col items-center gap-1 text-indigo-600">
           <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path></svg>
           <span className="text-[10px] font-bold uppercase">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-400">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"></path></svg>
           <span className="text-[10px] font-bold uppercase">Stats</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-indigo-400">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"></path></svg>
           <span className="text-[10px] font-bold uppercase">Quests</span>
        </button>
      </nav>
    </div>
  );
};
