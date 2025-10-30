
import React from 'react';
import { Barometer } from './Barometer';
import { EmotionalForecast } from '../types';

interface EmotionalWeatherDisplayProps {
  forecast: EmotionalForecast;
  city: string;
}

export const EmotionalWeatherDisplay: React.FC<EmotionalWeatherDisplayProps> = ({ forecast, city }) => {
  return (
    <div className="w-full flex flex-col items-center text-center p-4 animate-fade-in">
      <h2 className="text-3xl font-light text-slate-400 capitalize">{city}</h2>
      <Barometer score={forecast.score} />
      <div className="mt-6">
        <p className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-emerald-400">
          {forecast.mainMood}
        </p>
        <p className="text-slate-400 mt-1">
          with a {forecast.chance}% chance of <span className="font-semibold text-slate-300">{forecast.secondaryMood}</span>
        </p>
      </div>
      <p className="text-sm text-slate-500 mt-8 max-w-md italic">
        "{forecast.summary}"
      </p>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if not possible globally.
// As we can't edit tailwind.config.js, we add it here.
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.8s ease-out forwards;
}
`;
document.head.appendChild(style);
