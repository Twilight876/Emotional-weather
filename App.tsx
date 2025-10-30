
import React, { useState, useCallback } from 'react';
import { CityInput } from './components/CityInput';
import { EmotionalWeatherDisplay } from './components/EmotionalWeatherDisplay';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';
import { fetchRedditPosts } from './services/redditService';
import { getEmotionalForecast } from './services/geminiService';
import { EmotionalForecast } from './types';

const App: React.FC = () => {
  const [city, setCity] = useState<string>('');
  const [forecast, setForecast] = useState<EmotionalForecast | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (searchCity: string) => {
    if (!searchCity) return;
    
    setIsLoading(true);
    setError(null);
    setForecast(null);
    setCity(searchCity);

    try {
      const posts = await fetchRedditPosts(searchCity);
      if (posts.length === 0) {
        throw new Error(`Could not find any recent activity for "${searchCity}". Try another city.`);
      }
      const emotionalForecast = await getEmotionalForecast(posts);
      setForecast(emotionalForecast);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-500">
          Emotional Weather
        </h1>
        <p className="text-slate-400 mt-2 max-w-2xl">
          Analyzing the digital heartbeat of cities. Enter a city to gauge its collective mood from recent online chatter.
        </p>
      </header>
      
      <main className="w-full max-w-2xl flex-grow flex flex-col items-center">
        <div className="w-full p-6 bg-slate-800/50 rounded-lg shadow-2xl backdrop-blur-sm border border-slate-700">
          <CityInput onSubmit={handleSearch} isLoading={isLoading} />
        </div>

        <div className="w-full mt-8 flex-grow flex items-center justify-center">
          {isLoading && <Loader />}
          {error && <ErrorDisplay message={error} />}
          {forecast && !isLoading && <EmotionalWeatherDisplay forecast={forecast} city={city} />}
          {!isLoading && !error && !forecast && (
            <div className="text-center text-slate-500">
              <p className="text-lg">Your city's forecast awaits.</p>
              <p className="text-sm">Try "San Diego", "New York", or "London".</p>
            </div>
          )}
        </div>
      </main>

      <footer className="w-full text-center p-4 mt-8 text-xs text-slate-600">
          <p>Disclaimer: This is an experimental visualization and does not represent actual sentiment. Data is simulated.</p>
      </footer>
    </div>
  );
};

export default App;
