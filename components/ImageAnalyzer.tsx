import React, { useState } from 'react';
import { Upload, AlertTriangle, Scan, Tag, Clock } from 'lucide-react';
import { analyzeFighterImage } from '../services/geminiService';
import { suggestSimilarArchiveEntries } from '../services/aiPhotoArchiveService';
import { FreedomFighter, AnalysisResult } from '../types';
import { translations, Language } from '../utils/translations';

interface ImageAnalyzerProps {
  onAddToArchive: (fighter: FreedomFighter) => void;
  language: Language;
}

const ImageAnalyzer: React.FC<ImageAnalyzerProps> = ({ onAddToArchive, language }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const t = translations[language].analyzer;

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setSelectedFile(file);
        setResult(null); // Reset previous results
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setError(null);
    
    try {
        const aiData = await analyzeFighterImage(selectedImage);
        
        // Find matches from our mock DB based on the tags returned by AI
        const suggestedMatches = suggestSimilarArchiveEntries(aiData.tags);

        const formattedResult: AnalysisResult = {
            tags: aiData.tags,
            possibleEra: "1971 Liberation War", // Context enforced by prompt
            confidenceScore: aiData.confidenceScore || 85,
            suggestedMatches: suggestedMatches,
            historicalContext: aiData.description
        };

        setResult(formattedResult);
    } catch (e) {
        console.error(e);
        setError("Analysis failed. Please try again or check your connection.");
    } finally {
        setIsAnalyzing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-charcoal-900 dark:text-heritage-cream mb-4">{t.title}</h2>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {t.description} 
          <span className="block mt-2 text-heritage-gold text-sm font-medium border border-heritage-gold/20 bg-heritage-gold/5 py-1 px-3 rounded inline-block">
             AI POWERED ANALYSIS
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upload Column */}
        <div className="space-y-6">
          <div 
            className={`relative border-2 border-dashed rounded-lg p-8 flex flex-col items-center justify-center min-h-[400px] transition-colors duration-300 ${
              selectedImage 
                ? 'border-heritage-green bg-gray-50 dark:bg-charcoal-800' 
                : 'border-gray-300 dark:border-charcoal-600 bg-gray-50 dark:bg-charcoal-800/50 hover:border-heritage-gold hover:bg-white dark:hover:bg-charcoal-800'
            }`}
          >
            {selectedImage ? (
              <div className="relative w-full h-full flex items-center justify-center">
                <img src={selectedImage} alt="Upload preview" className="max-h-[350px] w-auto object-contain rounded shadow-lg" />
                {isAnalyzing && (
                    <div className="absolute inset-0 bg-white/80 dark:bg-charcoal-900/80 flex flex-col items-center justify-center backdrop-blur-sm">
                        <div className="relative">
                             <div className="w-16 h-16 border-4 border-heritage-red/30 border-t-heritage-red rounded-full animate-spin"></div>
                             <Scan className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-heritage-red w-6 h-6 animate-pulse" />
                        </div>
                        <p className="mt-4 text-charcoal-900 dark:text-heritage-cream font-mono text-sm tracking-wider animate-pulse">{t.scanning}</p>
                    </div>
                )}
              </div>
            ) : (
              <div className="text-center">
                <div className="mx-auto h-16 w-16 bg-gray-200 dark:bg-charcoal-700 rounded-full flex items-center justify-center mb-4 text-gray-500 dark:text-gray-400">
                  <Upload className="h-8 w-8" />
                </div>
                <label className="cursor-pointer group">
                  <span className="mt-2 block text-lg font-medium text-charcoal-900 dark:text-heritage-cream group-hover:text-heritage-gold transition-colors">{t.selectText}</span>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </label>
                <p className="mt-2 text-xs text-gray-500 uppercase tracking-wide">{t.uploadHelp}</p>
              </div>
            )}
            
            {selectedImage && !isAnalyzing && !result && (
                <button
                  onClick={handleAnalyze}
                  className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-heritage-green text-white px-6 py-2 rounded-full shadow-lg hover:bg-green-700 transition-colors flex items-center"
                >
                  <Scan className="w-4 h-4 mr-2" />
                  {t.runAnalysis}
                </button>
            )}
          </div>

          {error && (
              <div className="p-4 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded border border-red-200 dark:border-red-800 text-sm text-center">
                  {error}
              </div>
          )}

          <div className="bg-yellow-50 dark:bg-charcoal-800 p-4 rounded border-l-4 border-yellow-600 flex items-start">
             <AlertTriangle className="w-5 h-5 text-yellow-600 mr-3 mt-0.5 flex-shrink-0" />
             <div className="text-sm text-gray-700 dark:text-gray-300">
                <p className="font-bold text-yellow-600 dark:text-yellow-500 mb-1">{t.ethicalTitle}</p>
                {t.ethicalText}
             </div>
          </div>
        </div>

        {/* Results Column */}
        <div className="bg-white dark:bg-charcoal-800 rounded-lg border border-gray-200 dark:border-charcoal-700 overflow-hidden flex flex-col shadow-lg">
          <div className="p-4 border-b border-gray-200 dark:border-charcoal-700 bg-gray-50 dark:bg-charcoal-900">
             <h3 className="font-serif text-xl text-charcoal-900 dark:text-heritage-cream">{t.resultsTitle}</h3>
          </div>
          
          <div className="flex-grow p-6">
            {!result && !isAnalyzing && (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 opacity-50">
                <Scan className="h-16 w-16 mb-4 stroke-1" />
                <p>{t.emptyState}</p>
              </div>
            )}

            {result && (
              <div className="space-y-6 animate-fadeIn">
                {/* Confidence */}
                <div className="flex items-center justify-between">
                   <div className="text-gray-500 dark:text-gray-400 text-sm">{t.confidence}</div>
                   <div className="text-2xl font-mono text-heritage-green font-bold">{result.confidenceScore}%</div>
                </div>
                <div className="w-full bg-gray-200 dark:bg-charcoal-900 rounded-full h-2">
                   <div 
                    className="bg-heritage-green h-2 rounded-full transition-all duration-1000 ease-out" 
                    style={{width: `${result.confidenceScore}%`}}
                   ></div>
                </div>

                {/* Context */}
                <div className="bg-gray-50 dark:bg-charcoal-900/50 p-4 rounded border border-gray-200 dark:border-charcoal-700">
                    <h4 className="flex items-center text-heritage-gold text-sm font-bold mb-2">
                        <Clock className="w-4 h-4 mr-2" />
                        {t.contextTitle}
                    </h4>
                    <p className="text-charcoal-900 dark:text-gray-200 text-sm leading-relaxed whitespace-pre-wrap">
                        {result.historicalContext}
                    </p>
                </div>

                {/* Matches */}
                <div>
                   <h4 className="text-sm font-bold text-gray-500 dark:text-gray-300 uppercase tracking-wider mb-3">{t.matches}</h4>
                   {result.suggestedMatches.length > 0 ? (
                       result.suggestedMatches.map(match => (
                           <div key={match.id} className="flex gap-4 p-3 bg-gray-50 dark:bg-charcoal-900 rounded border border-gray-200 dark:border-charcoal-600 hover:border-heritage-gold transition-colors cursor-pointer mb-2">
                               <img src={match.imageUrl} className="w-16 h-16 object-cover rounded bg-gray-200 dark:bg-charcoal-800" alt={match.name} />
                               <div>
                                   <div className="font-serif text-charcoal-900 dark:text-heritage-cream font-bold">{match.name}</div>
                                   <div className="text-xs text-heritage-red mt-1">{match.role} • {match.era}</div>
                                   <button onClick={() => onAddToArchive(match)} className="text-xs text-heritage-green hover:underline mt-2">{t.viewProfile} &rarr;</button>
                               </div>
                           </div>
                       ))
                   ) : (
                       <div className="p-4 bg-gray-50 dark:bg-charcoal-900/50 rounded border border-gray-200 dark:border-charcoal-700 text-gray-500 dark:text-gray-400 text-sm text-center">
                           {t.noMatch}
                       </div>
                   )}
                </div>

                {/* Tags */}
                <div>
                    <h4 className="flex items-center text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider mb-2">
                        <Tag className="w-3 h-3 mr-2" /> {t.tagsTitle}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {result.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-gray-100 dark:bg-charcoal-700 text-gray-700 dark:text-gray-300 text-xs rounded border border-gray-200 dark:border-charcoal-600">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageAnalyzer;