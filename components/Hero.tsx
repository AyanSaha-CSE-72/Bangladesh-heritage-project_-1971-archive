
import React from 'react';
import { Camera, ChevronRight } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface HeroProps {
  onStart: () => void;
  onBrowse: () => void;
  language: Language;
}

const Hero: React.FC<HeroProps> = ({ onStart, onBrowse, language }) => {
  const t = translations[language].hero;

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-50 dark:bg-charcoal-900 transition-colors duration-500">
      
      {/* Background Visuals */}
      <div className="absolute inset-0 z-0">
        {/* Abstract collage placeholder */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1576506542790-5124447f2a98?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 dark:opacity-20 grayscale mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent dark:from-charcoal-900 dark:via-charcoal-900/80 dark:to-transparent"></div>
        
        {/* Subtle animated particles (CSS only simulation) */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-heritage-green/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-heritage-red/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        <div className="inline-block mb-6 animate-fadeIn">
          <span className="py-1 px-3 rounded-full border border-heritage-gold/30 bg-heritage-gold/10 text-heritage-gold text-xs tracking-widest uppercase font-bold">
            {t.badge}
          </span>
        </div>

        <h1 className="text-5xl md:text-7xl font-serif font-bold text-charcoal-900 dark:text-heritage-cream tracking-tight mb-6 drop-shadow-sm dark:drop-shadow-lg">
          {t.titleStart} <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-heritage-green via-heritage-gold to-heritage-red">
            {t.titleEnd}
          </span>
        </h1>

        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 dark:text-gray-400 font-light leading-relaxed">
          {t.subtitle}
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={onBrowse}
            className="group w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-gray-300 dark:border-charcoal-600 bg-white/80 dark:bg-charcoal-800/50 backdrop-blur-sm hover:bg-gray-100 dark:hover:bg-charcoal-700 text-charcoal-900 dark:text-heritage-cream text-lg font-medium rounded-sm transition-all duration-300 hover:border-heritage-gold"
          >
            {t.browseBtn}
            <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onStart}
            className="w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-transparent text-lg font-medium rounded-sm text-white bg-heritage-red hover:bg-heritage-darkRed shadow-lg shadow-heritage-red/20 transition-all duration-300 hover:scale-105"
          >
            <Camera className="w-5 h-5 mr-2" />
            {t.uploadBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
