import React, { useState } from 'react';
import { Flame, Heart, User, Loader2 } from 'lucide-react';

interface InputSectionProps {
  onSubmit: (name: string, type: 'roast' | 'compliment') => void;
  isLoading: boolean;
}

const InputSection: React.FC<InputSectionProps> = ({ onSubmit, isLoading }) => {
  const [name, setName] = useState('');

  const handleSubmit = (type: 'roast' | 'compliment') => {
    if (name.trim() && !isLoading) {
      onSubmit(name.trim(), type);
    }
  };

  return (
    <section className="max-w-2xl mx-auto">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          Ready for the AI Treatment?
        </h3>
        
        <div className="space-y-6">
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name or describe yourself..."
              className="w-full pl-12 pr-4 py-4 bg-white/10 border border-white/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300"
              disabled={isLoading}
              onKeyPress={(e) => e.key === 'Enter' && handleSubmit('roast')}
            />
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => handleSubmit('roast')}
              disabled={!name.trim() || isLoading}
              className="flex-1 flex items-center justify-center space-x-3 py-4 px-6 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Flame className="w-5 h-5" />
              )}
              <span>Roast Me! 🔥</span>
            </button>
            
            <button
              onClick={() => handleSubmit('compliment')}
              disabled={!name.trim() || isLoading}
              className="flex-1 flex items-center justify-center space-x-3 py-4 px-6 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold rounded-xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Heart className="w-5 h-5" />
              )}
              <span>Compliment Me! 💖</span>
            </button>
          </div>
        </div>
        
        <div className="mt-6 text-center text-sm text-gray-400">
          <p>💡 Pro tip: Be specific for better results! Try "a person who drinks too much coffee"</p>
        </div>
      </div>
    </section>
  );
};

export default InputSection;