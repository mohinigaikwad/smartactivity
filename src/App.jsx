import React, { useState } from 'react';
import WeatherSuggestor from './components/WeatherSuggestor';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            🌤️ Smart Activity Suggestor
          </h1>
          <p className="text-white text-lg opacity-90">
            Get personalized activity suggestions based on weather conditions
          </p>
        </header>
        <WeatherSuggestor />
      </div>
    </div>
  );
}

export default App;

