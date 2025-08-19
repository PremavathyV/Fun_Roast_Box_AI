import React from 'react';
import { Flame, Heart } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="w-full py-6 px-4 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto flex items-center justify-center">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Flame className="w-8 h-8 text-orange-400 animate-pulse" />
            <Heart className="w-4 h-4 text-pink-400 absolute -top-1 -right-1" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            RoastBot AI
          </h1>
        </div>
      </div>
    </header>
  );
};

export default Header;