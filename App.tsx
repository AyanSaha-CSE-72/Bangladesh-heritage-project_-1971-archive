
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImageAnalyzer from './components/ImageAnalyzer';
import Archive from './components/Archive';
import StoryViewer from './components/StoryViewer';
import About from './components/About';
import { FreedomFighter } from './types';
import { getFullArchive } from './services/aiPhotoArchiveService';
import { Language } from './utils/translations';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<Language>('en');
  // Initialize with mock data from service
  const [archive, setArchive] = useState<FreedomFighter[]>(getFullArchive());

  const addToArchive = (fighter: FreedomFighter) => {
    setArchive(prev => [fighter, ...prev]);
    setCurrentPage('archive');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <Hero onStart={() => setCurrentPage('identify')} onBrowse={() => setCurrentPage('archive')} language={language} />;
      case 'identify':
        return <ImageAnalyzer onAddToArchive={addToArchive} language={language} />;
      case 'archive':
        return <Archive fighters={archive} language={language} />;
      case 'stories':
        return <StoryViewer language={language} />;
      case 'about':
        return <About language={language} />;
      default:
        return <Hero onStart={() => setCurrentPage('identify')} onBrowse={() => setCurrentPage('archive')} language={language} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-charcoal-900 text-charcoal-900 dark:text-gray-100 font-sans selection:bg-heritage-red selection:text-white transition-colors duration-500">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} language={language} setLanguage={setLanguage} />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      {currentPage !== 'about' && (
        <footer className="bg-white dark:bg-black py-8 border-t border-gray-200 dark:border-charcoal-800 transition-colors duration-500">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <div>
              <span className="text-gray-500 dark:text-gray-400 font-bold">{language === 'en' ? 'Bangladesh Heritage Project' : 'বাংলাদেশ হেরিটেজ প্রজেক্ট'}</span>
            </div>
            <div className="mt-4 md:mt-0">
               {language === 'en' ? 'Built by Ayan Saha' : 'তৈরি করেছেন অয়ন সাহা'}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
