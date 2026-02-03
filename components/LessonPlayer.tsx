
import React, { useState, useEffect } from 'react';
import { Lesson, StepType } from '../types';
import { Mascot } from './Mascot';
import { AITutorModal } from './AITutorModal';

interface LessonPlayerProps {
  lesson: Lesson;
  onFinish: (xp: number) => void;
  onClose: () => void;
}

export const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson, onFinish, onClose }) => {
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showAITutor, setShowAITutor] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [totalXp, setTotalXp] = useState(0);

  const step = lesson.steps[currentStepIdx];

  useEffect(() => {
    let timer: any;
    if (step.timed && !isAnswered && timeLeft > 0) {
      timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      checkAnswer('');
    }
    return () => clearInterval(timer);
  }, [step, isAnswered, timeLeft]);

  const checkAnswer = (option: string) => {
    if (isAnswered) return;
    
    setSelectedOption(option);
    setIsAnswered(true);
    const correct = option === step.correctAnswer;
    setIsCorrect(correct);
    if (correct) {
      setTotalXp(prev => prev + 10);
    }
  };

  const nextStep = () => {
    if (currentStepIdx < lesson.steps.length - 1) {
      setCurrentStepIdx(currentStepIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(false);
      setTimeLeft(15);
    } else {
      onFinish(totalXp + lesson.xpReward);
    }
  };

  const progress = ((currentStepIdx) / lesson.steps.length) * 100;

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b flex items-center gap-4">
        <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full">
           <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
        <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden relative">
          <div 
            className="h-full bg-green-500 transition-all duration-500 relative" 
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 progress-bar-shine"></div>
          </div>
        </div>
        <div className="flex items-center gap-1 text-orange-500 font-bold">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13.536 14.95a1 1 0 010-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414 0zM6.464 14.95a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414z"></path></svg>
          {totalXp}
        </div>
      </div>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-6 py-8 max-w-2xl mx-auto w-full">
        <div className="mb-4">
          <span className="text-xs font-bold text-indigo-500 uppercase tracking-widest">{step.type}</span>
          <h2 className="text-2xl font-bold text-slate-800">{step.title}</h2>
        </div>

        {step.visualUrl && (
          <div className="mb-6 rounded-3xl overflow-hidden shadow-md border-4 border-indigo-50">
            <img src={step.visualUrl} alt="visual" className="w-full object-cover aspect-video" />
          </div>
        )}

        <div className="prose text-lg text-slate-600 mb-8 leading-relaxed">
          {step.content}
        </div>

        {step.options && (
          <div className="space-y-3 mb-8">
            {step.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => checkAnswer(opt)}
                disabled={isAnswered}
                className={`w-full p-4 text-left rounded-2xl border-2 font-semibold text-lg transition-all ${
                  isAnswered
                    ? opt === step.correctAnswer
                      ? 'bg-green-50 border-green-500 text-green-700'
                      : opt === selectedOption
                        ? 'bg-red-50 border-red-500 text-red-700'
                        : 'border-slate-100 opacity-50'
                    : 'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50 active:scale-95'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>{opt}</span>
                  {isAnswered && opt === step.correctAnswer && (
                    <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {step.timed && !isAnswered && (
          <div className="flex justify-center mb-6">
            <div className={`w-16 h-16 rounded-full border-4 flex items-center justify-center text-xl font-bold ${timeLeft < 5 ? 'border-red-500 text-red-500 animate-pulse' : 'border-indigo-500 text-indigo-500'}`}>
              {timeLeft}s
            </div>
          </div>
        )}
      </main>

      {/* Footer / Feedback */}
      <div className={`p-6 border-t ${isAnswered ? (isCorrect ? 'bg-green-50' : 'bg-red-50') : 'bg-white'}`}>
        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {isAnswered ? (
            <div className="flex items-center gap-4 bounce-in">
              <div className="p-3 bg-white rounded-full shadow-sm">
                <span className="text-3xl">{isCorrect ? '✨' : '😅'}</span>
              </div>
              <div className="flex-1">
                <p className={`font-bold text-xl ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                  {isCorrect ? 'Awesome! You got it.' : 'Oops, not quite!'}
                </p>
                {!isCorrect && <p className="text-red-600 text-sm">{step.hint}</p>}
              </div>
              <button 
                onClick={nextStep}
                className={`px-8 py-3 rounded-2xl font-bold text-white shadow-lg transition-all active:scale-95 ${isCorrect ? 'bg-green-500 hover:bg-green-600' : 'bg-red-500 hover:bg-red-600'}`}
              >
                Continue
              </button>
            </div>
          ) : (
            <div className="flex gap-4">
               <button 
                onClick={() => setShowAITutor(true)}
                className="px-6 py-3 border-2 border-slate-200 rounded-2xl font-bold text-slate-500 hover:border-indigo-200 hover:text-indigo-600 transition-all flex items-center gap-2"
              >
                <Mascot size="sm" className="w-6 h-6" />
                Ask Arya
              </button>
              {(!step.options || step.type === StepType.STORY || step.type === StepType.EXPLANATION) && (
                <button 
                  onClick={nextStep}
                  className="flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold text-xl shadow-lg hover:bg-indigo-700 transition-all active:scale-95"
                >
                  Continue
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <AITutorModal 
        isOpen={showAITutor} 
        onClose={() => setShowAITutor(false)} 
        context={`${lesson.subject} - ${lesson.chapter} - ${step.title}`}
      />
    </div>
  );
};
