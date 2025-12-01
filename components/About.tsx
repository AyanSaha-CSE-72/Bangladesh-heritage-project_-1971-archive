
import React from 'react';
import { Shield, Users, Heart } from 'lucide-react';
import { translations, Language } from '../utils/translations';

interface AboutProps {
    language: Language;
}

const About: React.FC<AboutProps> = ({ language }) => {
  const t = translations[language].about;

  return (
    <div className="bg-gray-50 dark:bg-charcoal-900 min-h-screen py-16 px-4 transition-colors duration-500">
      <div className="max-w-3xl mx-auto space-y-16">
        
        {/* Intro */}
        <section className="text-center">
           <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal-900 dark:text-heritage-cream mb-6">{t.title}</h2>
           <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
             {t.description}
           </p>
        </section>

        {/* Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="bg-white dark:bg-charcoal-800 p-6 rounded border border-gray-200 dark:border-charcoal-700 text-center shadow-sm">
              <Shield className="w-8 h-8 text-heritage-gold mx-auto mb-4" />
              <h3 className="font-bold text-charcoal-900 dark:text-white mb-2">{t.pillar1}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.pillar1Desc}</p>
           </div>
           <div className="bg-white dark:bg-charcoal-800 p-6 rounded border border-gray-200 dark:border-charcoal-700 text-center shadow-sm">
              <Users className="w-8 h-8 text-heritage-green mx-auto mb-4" />
              <h3 className="font-bold text-charcoal-900 dark:text-white mb-2">{t.pillar2}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.pillar2Desc}</p>
           </div>
           <div className="bg-white dark:bg-charcoal-800 p-6 rounded border border-gray-200 dark:border-charcoal-700 text-center shadow-sm">
              <Heart className="w-8 h-8 text-heritage-red mx-auto mb-4" />
              <h3 className="font-bold text-charcoal-900 dark:text-white mb-2">{t.pillar3}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.pillar3Desc}</p>
           </div>
        </section>

        {/* Ethics */}
        <section className="bg-white dark:bg-charcoal-800 p-8 rounded border-l-4 border-heritage-red shadow-sm">
           <h3 className="text-xl font-serif font-bold text-charcoal-900 dark:text-white mb-4">{t.ethicsTitle}</h3>
           <div className="space-y-4 text-gray-600 dark:text-gray-300 text-sm">
              <p>
                <strong>{t.ethics1}</strong>
              </p>
              <p>
                <strong>{t.ethics2}</strong>
              </p>
              <p>
                {t.ethics3}
              </p>
           </div>
        </section>

        {/* Credits */}
        <section className="text-center pt-8 border-t border-gray-200 dark:border-charcoal-700">
           <p className="text-gray-500 font-serif">
             {t.credit} <span className="text-charcoal-900 dark:text-heritage-cream font-bold">Ayan Saha</span>
           </p>
           <p className="text-xs text-gray-500 dark:text-gray-600 mt-2">{t.copyright}</p>
        </section>

      </div>
    </div>
  );
};

export default About;
