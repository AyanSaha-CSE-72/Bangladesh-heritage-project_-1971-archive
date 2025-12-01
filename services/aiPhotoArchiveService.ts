import { FreedomFighter, AnalysisResult } from '../types';

// Images for consistent reliable display
const MAP_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Map_of_Bangladesh.svg/800px-Map_of_Bangladesh.svg.png";
const FLAG_IMAGE = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f9/Flag_of_Bangladesh.svg/800px-Flag_of_Bangladesh.svg.png";

// Mock Data for Simulation
const MOCK_DB: FreedomFighter[] = [
  {
    id: "ff-001",
    name: "Bir Sreshtho Matiur Rahman",
    role: "Martyr",
    era: "1971 Liberation War",
    rank: "Flight Lieutenant",
    sector: "Air Force",
    location: "Karachi (Attempted Escape)",
    description: "Matiur Rahman was a Flight Lieutenant in the Pakistan Air Force. On 20 August 1971, he attempted to hijack a T-33 trainer aircraft to join the liberation movement. He is revered as one of the greatest martyrs of the war.",
    imageUrl: FLAG_IMAGE,
    tags: ["Bir Sreshtho", "Air Force", "Pilot", "Hero", "Military"],
    status: "Identified",
    interviewExcerpt: "My soul belongs to Bengal. I cannot let my skills serve the oppressor.",
    sources: ["Bangladesh Air Force Archives", "Liberation War Museum"]
  },
  {
    id: "ff-002",
    name: "Jahanara Imam",
    role: "Organizer",
    era: "1971 Liberation War",
    location: "Dhaka",
    description: "Known as 'Shaheed Janani' (Mother of Martyrs), she wrote the famous diary 'Ekattorer Dingulee'. Her son Shafi Imam Rumi was a guerrilla fighter who was martyred.",
    imageUrl: MAP_IMAGE,
    tags: ["Shaheed Janani", "Writer", "Activist", "Civilian Organizer", "Female"],
    status: "Identified",
    interviewExcerpt: "We fought not with weapons, but with our will to survive and document the truth.",
    sources: ["Ekattorer Dingulee"]
  },
  {
    id: "ff-004",
    name: "Bangabandhu Sheikh Mujibur Rahman",
    role: "Organizer",
    era: "1971 Liberation War",
    location: "Dhaka",
    rank: "Father of the Nation",
    description: "The founding father of Bangladesh, whose historic 7th March speech inspired the nation to fight for independence. Although arrested on the night of March 25th, his leadership guided the provisional government and the freedom fighters throughout the war.",
    imageUrl: MAP_IMAGE,
    tags: ["Father of the Nation", "Leadership", "Politician", "Icon", "Male"],
    status: "Identified",
    interviewExcerpt: "This time the struggle is for our freedom. This time the struggle is for our independence.",
    sources: ["Bangladesh National Archives", "7th March Speech"]
  },
  {
    id: "ff-005",
    name: "Tajuddin Ahmad",
    role: "Organizer",
    era: "1971 Liberation War",
    location: "Mujibnagar",
    rank: "Prime Minister",
    description: "The first Prime Minister of Bangladesh, who led the provisional government in exile during the liberation war. He was instrumental in coordinating the Mukti Bahini and gathering international support.",
    imageUrl: MAP_IMAGE,
    tags: ["Prime Minister", "Mujibnagar Government", "Leader", "Politician"],
    status: "Identified",
    interviewExcerpt: "We are fighting for a democratic Bangladesh where justice will prevail for all.",
    sources: ["Mujibnagar Documents"]
  },
  {
    id: "ff-006",
    name: "Bir Protik Taramon Bibi",
    role: "Freedom Fighter",
    era: "1971 Liberation War",
    sector: "Sector 11",
    location: "Kurigram",
    description: "One of the two female freedom fighters to receive the Bir Protik gallantry award. She fought in Sector 11 under Sector Commander Abu Taher, engaging in direct combat and gathering intelligence.",
    imageUrl: FLAG_IMAGE,
    tags: ["Bir Protik", "Female Fighter", "Sector 11", "Combatant", "Woman"],
    status: "Identified",
    interviewExcerpt: "I was not afraid of dying. I was afraid of living in a country that was not mine.",
    sources: ["Bir Protik Gazette"]
  },
  {
    id: "ff-007",
    name: "Munier Chowdhury",
    role: "Martyr",
    era: "1971 Liberation War",
    location: "Dhaka",
    description: "A prominent educator, playwright, and literary critic who was a victim of the mass killing of intellectuals on 14 December 1971. He was abducted from his home by the Al-Badr militia.",
    imageUrl: FLAG_IMAGE,
    tags: ["Intellectual", "Martyr", "Writer", "Educator", "Civilian"],
    status: "Identified",
    interviewExcerpt: "Language is the blood of our soul. Without it, we are mute.",
    sources: ["Martyred Intellectuals Memorial"]
  },
  {
    id: "ff-008",
    name: "Simon Dring",
    role: "Journalist",
    era: "1971 Liberation War",
    location: "Dhaka",
    description: "A British journalist who hid at the Hotel Intercontinental during Operation Searchlight. His reporting exposed the genocide to the world when all foreign journalists were ordered to leave.",
    imageUrl: MAP_IMAGE,
    tags: ["Journalist", "Foreign Friend", "Witness", "Male"],
    status: "Identified",
    interviewExcerpt: "The world needed to know what was happening in the darkness of that night.",
    sources: ["The Daily Telegraph Archives"]
  },
  {
     id: "ff-003",
     name: "Unknown Guerrilla Fighter",
     role: "Freedom Fighter",
     era: "1971 Liberation War",
     sector: "Sector 2",
     location: "Comilla Region",
     description: "An unidentified young fighter captured in a photograph near the Comilla border. Wearing a lungi and holding a standard issue rifle, symbolic of the civilian uprising.",
     imageUrl: FLAG_IMAGE,
     tags: ["Guerrilla", "Youth", "Sector 2", "Under Research", "Weapon", "Male"],
     status: "Unidentified",
     interviewExcerpt: "The fields are ours. The rivers are ours. They cannot take them.",
     sources: ["Associated Press Archive"]
  }
];

export const suggestSimilarArchiveEntries = (tags: string[]): FreedomFighter[] => {
  if (!tags || tags.length === 0) return [];
  
  // Basic recommendation logic: finding items that share at least one tag (case-insensitive)
  const lowerTags = tags.map(t => t.toLowerCase());
  return MOCK_DB.filter(item => 
    item.tags.some(itemTag => lowerTags.includes(itemTag.toLowerCase()))
  ).slice(0, 3); // Return top 3 matches
};

export const getFullArchive = (): FreedomFighter[] => {
  return MOCK_DB;
};