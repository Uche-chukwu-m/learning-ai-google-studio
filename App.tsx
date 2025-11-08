
import React, { useState, useCallback } from 'react';
import { generateCardText, generateCardImage } from './services/geminiService';
import type { MagicCardData } from './types';
import { MagicCard } from './components/MagicCard';
import { LoadingState } from './components/LoadingState';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [cardData, setCardData] = useState<MagicCardData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleGenerateCard = useCallback(async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for your card.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setCardData(null);

    try {
      setLoadingMessage('Brewing card concepts with Gemini...');
      const textData = await generateCardText(prompt);
      
      setLoadingMessage('Painting epic artwork with Imagen...');
      const imagePrompt = `Magic the Gathering card art, fantasy illustration. A detailed depiction of: ${textData.name}, which is a ${textData.typeLine}. Original user prompt: ${prompt}`;
      const imageUrl = await generateCardImage(imagePrompt);

      setCardData({ ...textData, imageUrl });
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  }, [prompt]);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 font-sans">
      <header className="w-full max-w-4xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
          AI Magic Card Generator
        </h1>
        <p className="text-gray-400 mt-2">
          Bring your wildest card ideas to life with the power of AI.
        </p>
      </header>
      
      <main className="w-full max-w-4xl flex flex-col items-center">
        <div className="w-full max-w-lg bg-gray-800 p-6 rounded-lg shadow-2xl border border-gray-700">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A wise, old turtle that controls time..."
            className="w-full h-28 p-3 bg-gray-900 border-2 border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-shadow"
            disabled={isLoading}
          />
          <button
            onClick={handleGenerateCard}
            disabled={isLoading}
            className="w-full mt-4 py-3 px-6 bg-purple-600 font-bold rounded-md hover:bg-purple-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-300 ease-in-out transform hover:scale-105 disabled:scale-100"
          >
            {isLoading ? 'Generating...' : 'Forge Card'}
          </button>
        </div>

        <div className="mt-10 w-full flex justify-center items-start min-h-[30rem]">
          {isLoading && <LoadingState message={loadingMessage} />}
          {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-300 p-4 rounded-lg max-w-md text-center">
              <p className="font-bold">An Error Occurred</p>
              <p>{error}</p>
            </div>
          )}
          {!isLoading && !error && cardData && <MagicCard card={cardData} />}
          {!isLoading && !error && !cardData && (
            <div className="text-center text-gray-500 max-w-sm">
                <p className="text-lg">Your generated card will appear here.</p>
                <p className="mt-2">Describe your vision in the box above and click "Forge Card" to begin.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
