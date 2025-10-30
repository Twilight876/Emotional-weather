
import React from 'react';

interface BarometerProps {
  score: number; // from -100 to 100
}

export const Barometer: React.FC<BarometerProps> = ({ score }) => {
  // Map score from [-100, 100] to rotation angle [-90, 90] degrees
  const rotation = (score / 100) * 90;

  const getBackgroundColor = (score: number) => {
    if (score < -66) return 'from-indigo-500 via-purple-500 to-pink-500';
    if (score < -33) return 'from-sky-600 to-indigo-600';
    if (score < 0) return 'from-blue-500 to-cyan-500';
    if (score < 33) return 'from-teal-400 to-blue-500';
    if (score < 66) return 'from-emerald-400 to-teal-500';
    return 'from-amber-400 to-orange-500';
  };

  const gradientClass = getBackgroundColor(score);

  return (
    <div className="relative w-72 h-36 sm:w-96 sm:h-48 mt-8">
      <div className={`absolute inset-0 rounded-t-full bg-gradient-to-t ${gradientClass} opacity-20`}></div>
      <div className="absolute inset-2 sm:inset-3 rounded-t-full bg-slate-900"></div>
      
      {/* Labels */}
      <div className="absolute w-full h-full top-0 left-0">
        <span className="absolute bottom-0 left-[5%] text-xs text-slate-500 transform -rotate-45 -translate-y-2">Gloomy</span>
        <span className="absolute top-[35%] left-[-2%] text-xs text-slate-500 transform -rotate-90">Anxious</span>
        <span className="absolute top-0 left-1/2 -translate-x-1/2 text-xs text-slate-500 -translate-y-2">Neutral</span>
        <span className="absolute top-[35%] right-[-2%] text-xs text-slate-500 transform rotate-90">Hopeful</span>
        <span className="absolute bottom-0 right-[5%] text-xs text-slate-500 transform rotate-45 -translate-y-2">Joyful</span>
      </div>

      {/* Needle */}
      <div
        className="absolute bottom-0 left-1/2 w-1 h-1/2 transform -translate-x-1/2 origin-bottom transition-transform duration-1000 ease-in-out"
        style={{ transform: `translateX(-50%) rotate(${rotation}deg)` }}
      >
        <div className="w-full h-full bg-emerald-400 rounded-t-full"></div>
      </div>
      
      {/* Pivot */}
      <div className="absolute bottom-0 left-1/2 w-4 h-4 bg-slate-700 rounded-full transform -translate-x-1/2 translate-y-1/2 border-2 border-slate-600"></div>
    </div>
  );
};
