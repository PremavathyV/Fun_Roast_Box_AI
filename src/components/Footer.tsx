import React from 'react';
import { Github, Heart, Code2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 py-8 px-4 bg-black/20 backdrop-blur-sm">
      <div className="container mx-auto text-center">
        <div className="flex justify-center items-center space-x-2 mb-4">
          <span className="text-gray-400">Made with</span>
          <Heart className="w-4 h-4 text-red-400 animate-pulse" />
          <span className="text-gray-400">and</span>
          <Code2 className="w-4 h-4 text-blue-400" />
          <span className="text-gray-400">by AI</span>
        </div>
        
        <div className="flex justify-center space-x-6 mb-4">
          <a 
            href="#" 
            className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center space-x-2"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a 
            href="#" 
            className="text-gray-400 hover:text-white transition-colors duration-200"
          >
            Privacy Policy
          </a>
          <a 
            href="#" 
            className="text-gray-400 hover:text-white transition-colors duration-200"
          >
            Terms of Service
          </a>
        </div>
        
        <p className="text-sm text-gray-500">
          © 2025 RoastBot AI. All roasts and compliments are AI-generated and for entertainment purposes only.
        </p>
      </div>
    </footer>
  );
};

export default Footer;