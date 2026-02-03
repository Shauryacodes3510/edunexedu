
import React, { useState } from 'react';
import { Board, Subject, Proficiency, UserProgress } from '../types';
import { Mascot } from './Mascot';

interface OnboardingProps {
  onComplete: (progress: UserProgress) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<Partial<UserProgress>>({
    xp: 0,
    streak: 1,
    level: 1,
    completedLessons: [],
    weakSubjects: []
  });

  const next = () => setStep(step + 1);

  const finish = () => {
    onComplete(data as UserProgress);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-blue-50">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 transform transition-all duration-500">
        <div className="flex justify-center mb-6">
          <Mascot size="lg" mood={step === 4 ? 'celebrating' : 'happy'} />
        </div>

        {step === 1 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-slate-800">Hi! I'm Arya. Which board are you studying in?</h2>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => { setData({ ...data, board: Board.CBSE }); next(); }}
                className="p-4 border-2 border-indigo-100 rounded-2xl hover:border-indigo-500 hover:bg-indigo-50 transition-all font-semibold"
              >
                CBSE
              </button>
              <button 
                onClick={() => { setData({ ...data, board: Board.ICSE }); next(); }}
                className="p-4 border-2 border-indigo-100 rounded-2xl hover:border-indigo-500 hover:bg-indigo-50 transition-all font-semibold"
              >
                ICSE
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-slate-800">Which subjects feel a bit tricky?</h2>
            <div className="grid grid-cols-2 gap-3">
              {Object.values(Subject).map(s => (
                <button 
                  key={s}
                  onClick={() => {
                    const weak = data.weakSubjects || [];
                    const newWeak = weak.includes(s) ? weak.filter(x => x !== s) : [...weak, s];
                    setData({ ...data, weakSubjects: newWeak });
                  }}
                  className={`p-3 border-2 rounded-2xl transition-all font-semibold ${
                    data.weakSubjects?.includes(s) ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-slate-100'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <button 
              onClick={next}
              disabled={!data.weakSubjects?.length}
              className="w-full py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg disabled:opacity-50"
            >
              Continue
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-center text-slate-800">How do you feel about your prep?</h2>
            <div className="space-y-3">
              {[
                { type: Proficiency.BEGINNER, label: '😟 Nervous', color: 'red' },
                { type: Proficiency.AVERAGE, label: '🙂 Okayish', color: 'blue' },
                { type: Proficiency.CONFIDENT, label: '😎 Let\'s go!', color: 'green' }
              ].map(p => (
                <button 
                  key={p.type}
                  onClick={() => { setData({ ...data, proficiency: p.type }); next(); }}
                  className="w-full p-4 border-2 border-slate-100 rounded-2xl hover:border-indigo-500 transition-all text-left flex justify-between items-center"
                >
                  <span className="font-bold text-lg">{p.label}</span>
                  <span className="text-slate-400 text-sm">{p.type}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="text-center space-y-6">
            <h2 className="text-3xl font-bold text-indigo-600">Perfect!</h2>
            <p className="text-slate-600">I've created a custom learning path just for you. Ready to score 100/100 without any stress?</p>
            <button 
              onClick={finish}
              className="w-full py-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl font-bold text-xl shadow-xl transition-all"
            >
              Start Learning! 🔥
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
