import React, { useState, useEffect } from 'react';
import { Flame, Heart, Sparkles, Trophy, User, Zap } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import InputSection from './components/InputSection';
import ResponseDisplay from './components/ResponseDisplay';
import Footer from './components/Footer';
import { Response } from './types';
import { generateResponse } from './services/aiService';

function App() {
  const [currentResponse, setCurrentResponse] = useState<Response | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (name: string, type: 'roast' | 'compliment') => {
    setIsLoading(true);
    
    try {
      const aiResponse = await generateResponse(name, type);
      const newResponse: Response = {
        id: Date.now().toString(),
        name,
        type,
        response: aiResponse,
        timestamp: new Date(),
        rating: Math.floor(Math.random() * 5) + 1 // Mock rating
      };
      
      setCurrentResponse(newResponse);
    } catch (error) {
      console.error('Error generating response:', error);
      setCurrentResponse({
        id: Date.now().toString(),
        name,
        type,
        response: "Oops! Something went wrong. Please try again!",
        timestamp: new Date(),
        rating: 1
      });
    } finally {
      setIsLoading(false);
    }
  };

  const clearResponse = () => {
    setCurrentResponse(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="relative">
        <Header />
        
        <main className="container mx-auto px-4 py-8 space-y-12">
          <Hero />
          
          <InputSection onSubmit={handleSubmit} isLoading={isLoading} />
          
          {(currentResponse || isLoading) && (
            <ResponseDisplay 
              response={currentResponse} 
              isLoading={isLoading}
              onClear={clearResponse}
            />
          )}
        </main>
        
        <Footer />
      </div>
    </div>
  );
}

export default App;