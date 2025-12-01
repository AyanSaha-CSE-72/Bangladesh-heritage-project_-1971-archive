export interface FreedomFighter {
  id: string;
  name: string;
  role: 'Freedom Fighter' | 'Martyr' | 'Organizer' | 'Journalist' | 'Civilian' | 'Unknown';
  era: string; // e.g., "1971 Liberation War", "Language Movement"
  rank?: string;
  sector?: string;
  location?: string;
  birthDate?: string;
  martyrdomDate?: string;
  description: string;
  imageUrl?: string;
  tags: string[];
  interviewExcerpt?: string;
  status: 'Identified' | 'Under Research' | 'Unidentified';
  sources?: string[];
}

export interface Story {
  id: string;
  title: string;
  personOrEvent: string;
  date: string;
  excerpt: string;
  fullContent: string;
  mediaType: 'audio' | 'video' | 'document';
  imageUrl?: string;
}

export interface AnalysisResult {
  tags: string[];
  possibleEra: string;
  confidenceScore: number;
  suggestedMatches: FreedomFighter[];
  historicalContext: string;
}
