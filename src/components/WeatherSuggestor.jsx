import React, { useState } from 'react';
import axios from 'axios';

const WeatherSuggestor = () => {
  const [cityName, setCityName] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!cityName.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError(null);
    setWeatherData(null);

    try {
      const response = await axios.get(`/api/weather/${cityName}`);
      // Handle MVC response format: { success: true, data: {...} }
      if (response.data.success && response.data.data) {
        setWeatherData(response.data.data);
      } else {
        setWeatherData(response.data);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || err.response?.data?.message || 'Failed to fetch weather data. Please try again.';
      setError(errorMessage);
      console.error('Error fetching weather:', err);
    } finally {
      setLoading(false);
    }
  };

  const getConditionEmoji = (condition) => {
    const emojiMap = {
      'Sunny': '☀️',
      'Rainy': '🌧️',
      'Clear': '☀️',
      'Snowy': '❄️',
      'Cloudy': '☁️'
    };
    return emojiMap[condition] || '🌤️';
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Input Form */}
      <div className="bg-white rounded-lg shadow-2xl p-6 mb-6">
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
            placeholder="Enter city name (e.g., Pune, Mumbai, Delhi)"
            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
          >
            {loading ? 'Loading...' : 'Get Suggestion'}
          </button>
        </form>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg mb-6 animate-shake">
          <p className="font-semibold">Error:</p>
          <p>{error}</p>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-600 mb-4"></div>
          <p className="text-gray-600 text-lg">Fetching weather data...</p>
        </div>
      )}

      {/* Weather Data Display */}
      {weatherData && !loading && (
        <div className="bg-white rounded-lg shadow-2xl p-8 animate-fadeIn">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">
              {getConditionEmoji(weatherData.generalCondition)} {weatherData.location}
            </h2>
            <p className="text-xl text-gray-600">{weatherData.generalCondition}</p>
          </div>

          {/* Weather Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-lg">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-1">Temperature</p>
                <p className="text-3xl font-bold text-blue-600">
                  {weatherData.temperature}°C
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-lg">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-1">Humidity</p>
                <p className="text-3xl font-bold text-green-600">
                  {weatherData.humidity}%
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-4 rounded-lg">
              <div className="text-center">
                <p className="text-gray-600 text-sm mb-1">Wind Speed</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {weatherData.windSpeed} km/h
                </p>
              </div>
            </div>
          </div>

          {/* Activity Suggestion */}
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-lg border-l-4 border-purple-500">
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              💡 Activity Suggestion
            </h3>
            <p className="text-lg text-gray-700">
              {weatherData.suggestion}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherSuggestor;

