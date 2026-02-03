
import React from 'react';

interface MascotProps {
  mood?: 'happy' | 'thinking' | 'celebrating' | 'oops';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Mascot: React.FC<MascotProps> = ({ mood = 'happy', size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-40 h-40'
  };

  const emoji = {
    happy: '🦉',
    thinking: '🧐',
    celebrating: '🥳',
    oops: '😅'
  };

  return (
    <div className={`flex items-center justify-center rounded-full bg-white shadow-lg border-4 border-indigo-100 ${sizes[size]} ${className}`}>
      <span className="text-4xl md:text-5xl">{emoji[mood]}</span>
    </div>
  );
};
