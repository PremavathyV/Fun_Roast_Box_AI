import React, { useState, useEffect } from 'react';
import { X, Copy, Share2, Flame, Heart, Loader2 } from 'lucide-react';
import { Response } from '../types';

interface ResponseDisplayProps {
  response: Response | null;
  isLoading: boolean;
  onClear: () => void;
}

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response, isLoading, onClear }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [showCopied, setShowCopied] = useState(false);

  useEffect(() => {
    if (response?.response) {
      setDisplayedText('');
      let index = 0;
      const text = response.response;
      
      const timer = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(timer);
        }
      }, 30);
      
      return () => clearInterval(timer);
    }
  }, [response]);

  const copyToClipboard = () => {
    if (response?.response) {
      navigator.clipboard.writeText(response.response);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    }
  };

  const shareResponse = () => {
    if (navigator.share && response) {
      navigator.share({
        title: `AI ${response.type === 'roast' ? 'Roast' : 'Compliment'}`,
        text: response.response,
      });
    }
  };

  if (isLoading) {
    return (
      <section className="max-w-3xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-purple-400 animate-spin mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-2">AI is thinking...</h3>
            <p className="text-gray-300">Crafting the perfect response just for you!</p>
          </div>
        </div>
      </section>
    );
  }

  if (!response) return null;

  return (
    <section className="max-w-3xl mx-auto animate-fadeIn">
      <div className={`bg-gradient-to-br ${
        response.type === 'roast' 
          ? 'from-red-500/20 to-orange-500/20 border-red-500/30' 
          : 'from-pink-500/20 to-purple-500/20 border-pink-500/30'
      } backdrop-blur-lg rounded-2xl p-8 border shadow-2xl relative`}>
        
        <button
          onClick={onClear}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="flex items-center space-x-3 mb-6">
          {response.type === 'roast' ? (
            <Flame className="w-8 h-8 text-orange-400" />
          ) : (
            <Heart className="w-8 h-8 text-pink-400" />
          )}
          <div>
            <h3 className="text-2xl font-bold text-white">
              {response.type === 'roast' ? '🔥 You Got Roasted!' : '💖 Sweet Compliments!'}
            </h3>
            <p className="text-gray-300">For: <span className="font-semibold">You</span></p>
          </div>
        </div>
        
        <div className={`bg-black/20 rounded-xl p-6 mb-6 border-l-4 ${
          response.type === 'roast' ? 'border-orange-400' : 'border-pink-400'
        }`}>
          <p className="text-lg text-white leading-relaxed font-medium">
            {displayedText}
            {displayedText.length < response.response.length && (
              <span className="animate-pulse">|</span>
            )}
          </p>
        </div>
        
        <div className="flex flex-wrap gap-3 justify-between items-center">
          <div className="flex items-center space-x-2 text-gray-400">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 h-2 rounded-full ${
                    i < response.rating 
                      ? response.type === 'roast' ? 'bg-orange-400' : 'bg-pink-400'
                      : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm">Rating: {response.rating}/5</span>
          </div>
          
          <div className="flex space-x-2">
            <button
              onClick={copyToClipboard}
              className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-200"
            >
              <Copy className="w-4 h-4" />
              <span>{showCopied ? 'Copied!' : 'Copy'}</span>
            </button>
            
            {navigator.share && (
              <button
                onClick={shareResponse}
                className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-all duration-200"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResponseDisplay;