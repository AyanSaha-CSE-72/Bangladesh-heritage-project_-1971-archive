
import React, { useState, useMemo } from 'react';
import { FreedomFighter } from '../types';
import { MapPin, Calendar, Search, Filter, X, User } from 'lucide-react';
import { translations, Language } from '../utils/translations';

// Use Map as a reliable fallback/placeholder
const FALLBACK_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Map_of_Bangladesh.svg/800px-Map_of_Bangladesh.svg.png";

interface ArchiveProps {
  fighters: FreedomFighter[];
  language: Language;
}

const Archive: React.FC<ArchiveProps> = ({ fighters, language }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("All");
  const [selectedFighter, setSelectedFighter] = useState<FreedomFighter | null>(null);
  const t = translations[language].archive;

  const filteredFighters = useMemo(() => {
    return fighters.filter(f => {
      const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            f.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesRole = filterRole === "All" || f.role === filterRole;
      return matchesSearch && matchesRole;
    });
  }, [fighters, searchTerm, filterRole]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-charcoal-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-500">
      {/* Header & Controls */}
      <div className="max-w-7xl mx-auto mb-12">
        <h2 className="text-4xl font-serif font-bold text-charcoal-900 dark:text-heritage-cream mb-4">{t.title}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-3xl leading-relaxed text-lg">{t.subtitle}</p>
        
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-white dark:bg-charcoal-800 p-4 rounded-lg border border-gray-200 dark:border-charcoal-700 shadow-lg">
          
          {/* Search */}
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-charcoal-600 rounded-md leading-5 bg-gray-50 dark:bg-charcoal-900 text-charcoal-900 dark:text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-heritage-gold focus:border-heritage-gold sm:text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4 w-full md:w-auto">
             <Filter className="w-5 h-5 text-gray-400 hidden md:block" />
             <select 
               className="bg-gray-50 dark:bg-charcoal-900 text-charcoal-900 dark:text-gray-300 border border-gray-300 dark:border-charcoal-600 rounded-md py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-heritage-gold w-full md:w-auto"
               value={filterRole}
               onChange={(e) => setFilterRole(e.target.value)}
             >
               <option value="All">{t.filters.all}</option>
               <option value="Freedom Fighter">{t.filters.fighter}</option>
               <option value="Martyr">{t.filters.martyr}</option>
               <option value="Organizer">{t.filters.organizer}</option>
               <option value="Civilian">{t.filters.civilian}</option>
               <option value="Intellectual">{t.filters.intellectual}</option>
               <option value="Journalist">{t.filters.journalist}</option>
             </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredFighters.map((fighter) => (
          <div 
            key={fighter.id} 
            className="group bg-white dark:bg-charcoal-800 rounded-sm overflow-hidden border border-gray-200 dark:border-charcoal-700 hover:border-heritage-gold transition-all duration-300 cursor-pointer museum-shadow hover:-translate-y-1"
            onClick={() => setSelectedFighter(fighter)}
          >
            <div className="aspect-[3/4] overflow-hidden relative bg-gray-200 dark:bg-charcoal-900 p-2">
              <img 
                src={fighter.imageUrl} 
                alt={fighter.name} 
                onError={(e) => {
                  (e.target as HTMLImageElement).onerror = null; 
                  (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                }}
                className="w-full h-full object-contain filter sepia-[0.1] group-hover:sepia-0 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent"></div>
              
              <div className="absolute top-2 right-2">
                 <span className={`px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm ${
                    fighter.status === 'Identified' ? 'bg-heritage-green text-white' : 'bg-charcoal-900/80 text-gray-300 border border-gray-600'
                 }`}>
                    {fighter.status === 'Identified' ? t.status.identified : t.status.underResearch}
                 </span>
              </div>
            </div>
            
            <div className="p-4">
              <h3 className="font-serif text-lg font-bold text-charcoal-900 dark:text-heritage-cream group-hover:text-heritage-gold transition-colors truncate">
                {fighter.name}
              </h3>
              <p className="text-xs text-heritage-red uppercase tracking-wider font-semibold mt-1 mb-2">
                {fighter.role}
              </p>
              <div className="flex items-center text-xs text-gray-500 mb-1">
                 <Calendar className="w-3 h-3 mr-1" />
                 {fighter.era}
              </div>
              {fighter.sector && (
                 <div className="flex items-center text-xs text-gray-500">
                    <MapPin className="w-3 h-3 mr-1" />
                    Sector {fighter.sector}
                 </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal */}
      {selectedFighter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
           <div className="bg-white dark:bg-charcoal-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg shadow-2xl border border-gray-300 dark:border-charcoal-600 flex flex-col md:flex-row relative">
              
              <button 
                onClick={() => setSelectedFighter(null)}
                className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-heritage-red bg-white/50 dark:bg-black/20 p-2 rounded-full z-10"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Image Side */}
              <div className="w-full md:w-2/5 bg-gray-100 dark:bg-black flex items-center justify-center p-4">
                 <img 
                    src={selectedFighter.imageUrl} 
                    alt={selectedFighter.name} 
                    className="max-h-[60vh] object-contain shadow-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                 />
              </div>

              {/* Content Side */}
              <div className="w-full md:w-3/5 p-8">
                 <div className="mb-6">
                    <span className="text-heritage-red font-bold tracking-widest text-xs uppercase mb-2 block">{selectedFighter.era}</span>
                    <h2 className="text-3xl font-serif font-bold text-charcoal-900 dark:text-heritage-cream mb-2">{selectedFighter.name}</h2>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-500 dark:text-gray-400">
                       {selectedFighter.rank && <span className="border border-gray-300 dark:border-charcoal-600 px-2 py-0.5 rounded">{selectedFighter.rank}</span>}
                       {selectedFighter.location && <span className="flex items-center"><MapPin className="w-3 h-3 mr-1"/> {selectedFighter.location}</span>}
                    </div>
                 </div>

                 <div className="prose prose-sm text-gray-600 dark:text-gray-300 mb-8 font-light leading-relaxed">
                    <p>{selectedFighter.description}</p>
                 </div>

                 {selectedFighter.interviewExcerpt && (
                    <div className="relative p-6 bg-gray-50 dark:bg-charcoal-800 rounded border-l-4 border-heritage-gold mb-6">
                       <p className="font-serif italic text-lg text-heritage-gold leading-relaxed">
                         "{selectedFighter.interviewExcerpt}"
                       </p>
                    </div>
                 )}

                 <div className="border-t border-gray-200 dark:border-charcoal-700 pt-6">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">{t.modal.tags} & {t.modal.sources}</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                       {selectedFighter.tags.map(tag => (
                          <span key={tag} className="text-xs bg-gray-100 dark:bg-charcoal-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded border border-gray-200 dark:border-charcoal-700 cursor-default">#{tag}</span>
                       ))}
                    </div>
                    {selectedFighter.sources && (
                        <div className="text-xs text-gray-500 dark:text-gray-600">
                           {t.modal.sources}: {selectedFighter.sources.join(", ")}
                        </div>
                    )}
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default Archive;
