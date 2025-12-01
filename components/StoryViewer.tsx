
import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, FileText, ChevronRight, Volume2 } from 'lucide-react';
import { Story } from '../types';
import { translations, Language } from '../utils/translations';

// Consistent images
const MAP_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Map_of_Bangladesh.svg/800px-Map_of_Bangladesh.svg.png";
const FLAG_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Flag_of_Bangladesh.svg/800px-Flag_of_Bangladesh.svg.png";

const MOCK_STORIES: Story[] = [
  {
    id: "s1",
    title: "The Night of March 25th",
    personOrEvent: "Dhaka University Massacre",
    date: "March 25, 1971",
    mediaType: "audio",
    excerpt: "I was hiding in the library. The sounds of boots were getting closer...",
    fullContent: "Placeholder for full interview transcript...",
    imageUrl: FLAG_IMAGE
  },
  {
    id: "s2",
    title: "Broadcasting Freedom",
    personOrEvent: "Shadhin Bangla Betar Kendra",
    date: "1971",
    mediaType: "video",
    excerpt: "Our voices were the only weapons we had to keep the hope alive across the border.",
    fullContent: "...",
    imageUrl: MAP_IMAGE
  }
];

interface StoryViewerProps {
    language: Language;
}

const StoryViewer: React.FC<StoryViewerProps> = ({ language }) => {
  const t = translations[language].stories;
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<number | null>(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handlePlayToggle = (id: string) => {
    if (playingId === id) {
      // Pause
      console.log(`Stopping audio narration for story: ${id}`);
      if (intervalRef.current) clearInterval(intervalRef.current);
      setPlayingId(null);
      setProgress(0);
    } else {
      // Stop any other playing audio
      if (intervalRef.current) clearInterval(intervalRef.current);
      
      // Start new
      console.log(`Starting audio narration for story: ${id}`);
      setPlayingId(id);
      setProgress(0);
      
      const duration = 5000; // 5 seconds simulation
      const interval = 50; // Update every 50ms
      const increment = (interval / duration) * 100;

      intervalRef.current = window.setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            setPlayingId(null);
            return 0;
          }
          return prev + increment;
        });
      }, interval);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>, id: string) => {
    // Only allow seeking if currently playing/active to keep simulation simple
    if (playingId !== id) return;

    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    
    // Calculate percentage and clamp between 0-100
    let newProgress = (clickX / width) * 100;
    newProgress = Math.max(0, Math.min(100, newProgress));
    
    setProgress(newProgress);
  };

  const formatTime = (percent: number) => {
    const totalSeconds = 5;
    const currentSeconds = Math.floor((percent / 100) * totalSeconds);
    return `0:0${currentSeconds}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-charcoal-900 py-16 px-4 transition-colors duration-500">
       <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-serif font-bold text-charcoal-900 dark:text-heritage-cream mb-4">{t.title}</h2>
          <p className="text-gray-600 dark:text-gray-400">{t.subtitle}</p>
       </div>

       <div className="max-w-5xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-charcoal-700"></div>

          <div className="space-y-12">
             {MOCK_STORIES.map((story, index) => (
                <div key={story.id} className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                   
                   {/* Date/Marker (Desktop) */}
                   <div className="hidden md:flex w-1/2 justify-end pr-8 relative">
                      {index % 2 === 0 ? null : (
                         <div className="text-right">
                             <div className="text-heritage-gold font-bold text-xl">{story.date}</div>
                             <div className="text-sm text-gray-500">{story.personOrEvent}</div>
                         </div>
                      )}
                      {/* Dot */}
                      <div className={`absolute top-1/2 ${index % 2 === 0 ? '-left-10' : '-right-10 transform translate-x-1/2'} w-4 h-4 rounded-full bg-heritage-red border-4 border-gray-50 dark:border-charcoal-900 z-10`}></div>
                   </div>
                   
                   {/* Card */}
                   <div className="w-full md:w-1/2 pl-12 md:pl-0">
                      <div className={`bg-white dark:bg-charcoal-800 p-6 rounded-lg border shadow-xl transition-all duration-300 group ${playingId === story.id ? 'border-heritage-gold ring-1 ring-heritage-gold' : 'border-gray-200 dark:border-charcoal-700 hover:border-heritage-gold'}`}>
                          <div className="flex items-start justify-between mb-2">
                             <div>
                                <div className="flex items-center space-x-2 mb-1">
                                    <span className="text-xs text-heritage-green uppercase tracking-wider font-bold">{story.mediaType}</span>
                                    {playingId === story.id && (
                                        <span className="flex items-center text-xs text-heritage-red font-bold animate-pulse">
                                            <Volume2 className="w-3 h-3 mr-1" /> Playing...
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-xl font-serif font-bold text-charcoal-900 dark:text-white mt-1 group-hover:text-heritage-gold transition-colors">{story.title}</h3>
                             </div>
                             
                             {/* Standard Icon for non-audio */}
                             {story.mediaType !== 'audio' && (
                                 <div className="bg-gray-100 dark:bg-charcoal-900 p-2 rounded-full text-gray-400">
                                     <FileText className="w-4 h-4" />
                                 </div>
                             )}
                          </div>

                          {/* Audio Player Controls */}
                          {story.mediaType === 'audio' && (
                              <div className="mt-4 mb-4 bg-gray-50 dark:bg-charcoal-900/50 rounded-lg p-3 border border-gray-100 dark:border-charcoal-700 flex items-center space-x-3">
                                  <button 
                                      onClick={() => handlePlayToggle(story.id)}
                                      className={`p-2 rounded-full text-white transition-colors flex-shrink-0 ${
                                          playingId === story.id 
                                            ? 'bg-heritage-red hover:bg-red-700' 
                                            : 'bg-heritage-gold hover:bg-yellow-600'
                                      }`}
                                  >
                                      {playingId === story.id ? <Pause size={14} fill="currentColor" /> : <Play size={14} fill="currentColor" />}
                                  </button>

                                  <div 
                                      className="flex-grow h-1.5 bg-gray-200 dark:bg-charcoal-600 rounded-full cursor-pointer relative group/bar"
                                      onClick={(e) => handleSeek(e, story.id)}
                                  >
                                      {/* Background track */}
                                      <div className="absolute inset-0 rounded-full"></div>
                                      
                                      {/* Progress Fill */}
                                      <div 
                                          className="absolute top-0 left-0 h-full bg-heritage-red rounded-full transition-all duration-100 ease-linear"
                                          style={{ width: `${playingId === story.id ? progress : 0}%` }}
                                      >
                                          {/* Handle */}
                                          {playingId === story.id && (
                                              <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-heritage-red rounded-full shadow-sm scale-0 group-hover/bar:scale-100 transition-transform"></div>
                                          )}
                                      </div>
                                  </div>

                                  <span className="text-xs font-mono text-gray-500 w-8 text-right flex-shrink-0">
                                      {playingId === story.id ? formatTime(progress) : '0:05'}
                                  </span>
                              </div>
                          )}
                          
                          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 italic">"{story.excerpt}"</p>
                          
                          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-charcoal-700">
                             <span className="text-xs text-gray-500 md:hidden">{story.date}</span>
                             <button className="text-sm text-charcoal-900 dark:text-heritage-cream hover:underline flex items-center ml-auto">
                                {t.readMore} <ChevronRight className="w-4 h-4 ml-1" />
                             </button>
                          </div>
                      </div>
                   </div>

                   {/* Right side text for alternating layout (Desktop) */}
                   <div className="hidden md:flex w-1/2 pl-8 relative">
                      {index % 2 === 0 ? (
                         <div className="text-left">
                             <div className="text-heritage-gold font-bold text-xl">{story.date}</div>
                             <div className="text-sm text-gray-500">{story.personOrEvent}</div>
                         </div>
                      ) : null}
                   </div>

                </div>
             ))}
          </div>
       </div>
    </div>
  );
};

export default StoryViewer;
