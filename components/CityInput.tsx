
import React, { useState } from 'react';

interface CityInputProps {
  onSubmit: (city: string) => void;
  isLoading: boolean;
}

export const CityInput: React.FC<CityInputProps> = ({ onSubmit, isLoading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(city);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter a city name..."
        disabled={isLoading}
        className="flex-grow w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-md focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all duration-300 text-slate-200 placeholder-slate-500 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={isLoading}
        className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-md hover:bg-emerald-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
      >
        {isLoading ? (
            <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing...
            </>
        ) : 'Get Forecast'}
      </button>
    </form>
  );
};
