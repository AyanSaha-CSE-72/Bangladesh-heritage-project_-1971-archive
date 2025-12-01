
import React, { useEffect, useState } from 'react';
import { Menu, X, Upload, BookOpen, Home, Moon, Sun, ScrollText, Info, Globe } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage, language, setLanguage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const t = translations[language].nav;

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const navItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'archive', label: t.archive, icon: BookOpen },
    { id: 'stories', label: t.stories, icon: ScrollText },
    { id: 'identify', label: t.identify, icon: Upload },
    { id: 'about', label: t.about, icon: Info },
  ];

  return (
    <nav className="bg-white/90 dark:bg-charcoal-900/95 backdrop-blur-md border-b border-gray-200 dark:border-charcoal-700 sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setCurrentPage('home')}>
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-heritage-green flex items-center justify-center border-2 border-heritage-gold shadow-lg group-hover:scale-105 transition-transform">
                 <div className="w-4 h-4 rounded-full bg-heritage-red"></div>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl tracking-wide text-charcoal-900 dark:text-heritage-cream">
                Freedom Fighter
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-heritage-gold">
                Recognition Archive
              </span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-baseline space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    currentPage === item.id
                      ? 'bg-gray-100 dark:bg-charcoal-800 text-charcoal-900 dark:text-heritage-gold shadow-md border border-gray-200 dark:border-charcoal-700'
                      : 'text-gray-500 dark:text-gray-400 hover:text-charcoal-900 dark:hover:text-heritage-cream hover:bg-gray-50 dark:hover:bg-charcoal-800/50'
                  }`}
                >
                  <item.icon className={`w-4 h-4 mr-2 ${currentPage === item.id ? 'text-heritage-red' : ''}`} />
                  {item.label}
                </button>
              ))}
            </div>

            <div className="h-6 w-px bg-gray-200 dark:bg-charcoal-700 mx-2"></div>

            {/* Language Toggle */}
            <button 
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="flex items-center p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-charcoal-800 transition-colors font-bold text-sm"
              aria-label="Toggle Language"
            >
              <Globe className="w-4 h-4 mr-1" />
              {language === 'en' ? 'BN' : 'EN'}
            </button>

            {/* Theme Toggle */}
            <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full bg-gray-100 dark:bg-charcoal-800 text-charcoal-900 dark:text-heritage-gold hover:bg-gray-200 dark:hover:bg-charcoal-700 transition-colors border border-gray-200 dark:border-charcoal-700"
              aria-label="Toggle Dark Mode"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden items-center space-x-3">
             <button 
              onClick={() => setLanguage(language === 'en' ? 'bn' : 'en')}
              className="p-2 rounded-full text-gray-500 dark:text-gray-400 font-bold"
            >
              {language === 'en' ? 'BN' : 'EN'}
            </button>
             <button 
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full text-charcoal-900 dark:text-heritage-gold hover:bg-gray-100 dark:hover:bg-charcoal-800"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-charcoal-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-charcoal-800 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-charcoal-900 border-b border-gray-200 dark:border-charcoal-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center px-3 py-3 rounded-md text-base font-medium ${
                  currentPage === item.id
                    ? 'bg-gray-100 dark:bg-charcoal-800 text-charcoal-900 dark:text-heritage-gold border-l-4 border-heritage-red'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-charcoal-800 hover:text-charcoal-900 dark:hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
