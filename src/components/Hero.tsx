import React from 'react';
import { Sparkles, Zap } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="text-center py-12">
      <div className="relative inline-block">
        <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-2 -left-2 animate-spin" />
        <h2 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
          Get{' '}
          <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            Roasted
          </span>{' '}
          or{' '}
          <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
            Praised
          </span>
        </h2>
        <Zap className="w-6 h-6 text-blue-400 absolute -bottom-2 -right-2 animate-bounce" />
      </div>
      
      <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
        Enter your name and let our AI either roast you to perfection or shower you with compliments. 
        Warning: Roasts may cause uncontrollable laughter! 🔥
      </p>
      
      <div className="flex justify-center space-x-8 text-sm text-gray-400">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
          <span>Savage Roasts</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse"></div>
          <span>Sweet Compliments</span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span>AI Powered</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;