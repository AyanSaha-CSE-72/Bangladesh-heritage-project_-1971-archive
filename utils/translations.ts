
export type Language = 'en' | 'bn';

export const translations = {
  en: {
    nav: {
      home: "Home",
      archive: "Archive",
      stories: "Stories",
      identify: "AI Identify",
      about: "About",
    },
    hero: {
      badge: "Bangladesh Heritage Project",
      titleStart: "AI Freedom Fighter",
      titleEnd: "Recognition Archive",
      subtitle: "Explore the stories of Bangladesh’s martyrs and heroes through intelligent image-driven archives.",
      browseBtn: "Browse Archive",
      uploadBtn: "Upload a Photo (Prototype)",
      footer: "Powered by Gemini • Curated by Historians"
    },
    archive: {
      title: "Digital Archive",
      subtitle: "Browse through our extensive collection of photographs, documents, and profiles documenting the 1971 Liberation War. This digital repository aims to identify the unknown and honor the known heroes of our nation.",
      searchPlaceholder: "Search by name, sector, or tag...",
      filters: {
        all: "All Roles",
        fighter: "Freedom Fighter",
        martyr: "Martyr",
        organizer: "Organizer",
        civilian: "Civilian",
        intellectual: "Intellectual",
        journalist: "Journalist"
      },
      status: {
        identified: "Identified",
        underResearch: "Under Research"
      },
      modal: {
        sources: "Sources",
        tags: "Tags"
      }
    },
    analyzer: {
      title: "AI Photo Recognition",
      description: "Upload a historical photo to scan for potential matches in our archive.",
      prototypeBadge: "PROTOTYPE SIMULATION",
      selectText: "Select a photo",
      uploadHelp: "Historical Portraits Recommended",
      runAnalysis: "Run Analysis",
      scanning: "SCANNING FEATURES...",
      ethicalTitle: "Ethical Notice",
      ethicalText: "AI outputs are suggestions only. Real identity recognition requires expert historian verification. This tool assists but does not replace human judgment.",
      resultsTitle: "Analysis Results",
      emptyState: "Upload a photo to begin analysis",
      confidence: "AI Confidence Score",
      matches: "Potential Archive Matches",
      noMatch: "No direct profile match found in the current digitized archive.",
      contextTitle: "Historical Context Analysis",
      tagsTitle: "Generated Tags",
      viewProfile: "View Profile"
    },
    stories: {
      title: "Oral Histories",
      subtitle: "Listen to the voices of those who witnessed history.",
      readMore: "Read Full Story"
    },
    about: {
      title: "Preserving 1971",
      description: "The Liberation War of Bangladesh is a saga of immense sacrifice and courage. This project utilizes modern Artificial Intelligence to analyze, tag, and organize historical photographs, making the history accessible to the new generation.",
      pillar1: "Preservation",
      pillar1Desc: "Digitizing fading photographs to protect them from the ravages of time.",
      pillar2: "Recognition",
      pillar2Desc: "Using AI to identify unknown heroes and connect them with their families.",
      pillar3: "Respect",
      pillar3Desc: "Handling every image with the dignity and honor due to a martyr.",
      ethicsTitle: "Ethics & Disclaimer",
      ethics1: "This is a conceptual prototype. It is not an official government database.",
      ethics2: "AI Limitations: Automated recognition is probabilistic. False positives can occur.",
      ethics3: "We are committed to the privacy and dignity of the victims.",
      credit: "Designed & Built by",
      copyright: "Bangladesh Heritage Project © 2025"
    }
  },
  bn: {
    nav: {
      home: "হোম",
      archive: "আর্কাইভ",
      stories: "গল্প",
      identify: "AI সনাক্তকরণ",
      about: "সম্পর্কে",
    },
    hero: {
      badge: "বাংলাদেশ হেরিটেজ প্রজেক্ট",
      titleStart: "এআই মুক্তিযোদ্ধা",
      titleEnd: "সনাক্তকরণ আর্কাইভ",
      subtitle: "বুদ্ধিবৃত্তিক চিত্র-ভিত্তিক আর্কাইভের মাধ্যমে বাংলাদেশের শহীদ এবং বীরদের গল্প অন্বেষণ করুন।",
      browseBtn: "আর্কাইভ ব্রাউজ করুন",
      uploadBtn: "ছবি আপলোড (প্রোটোটাইপ)",
      footer: "জেমিনি দ্বারা চালিত • ইতিহাসবিদদের দ্বারা সংগৃহীত"
    },
    archive: {
      title: "ডিজিটাল আর্কাইভ",
      subtitle: "আমাদের ১৯৭১ সালের মুক্তিযুদ্ধের ছবি, নথি এবং প্রোফাইলের বিশাল সংগ্রহ ব্রাউজ করুন। এই ডিজিটাল ভান্ডারের লক্ষ্য অজ্ঞাতদের সনাক্ত করা এবং জাতির পরিচিত বীরদের সম্মান জানানো।",
      searchPlaceholder: "নাম, সেক্টর বা ট্যাগ দ্বারা অনুসন্ধান করুন...",
      filters: {
        all: "সকল ভূমিকা",
        fighter: "মুক্তিযোদ্ধা",
        martyr: "শহীদ",
        organizer: "সংগঠক",
        civilian: "বেসামরিক",
        intellectual: "বুদ্ধিজীবী",
        journalist: "সাংবাদিক"
      },
      status: {
        identified: "সনাক্তকৃত",
        underResearch: "গবেষণাধীন"
      },
      modal: {
        sources: "সূত্র",
        tags: "ট্যাগ"
      }
    },
    analyzer: {
      title: "AI চিত্র সনাক্তকরণ",
      description: "আমাদের আর্কাইভে সম্ভাব্য মিল স্ক্যান করতে একটি ঐতিহাসিক ছবি আপলোড করুন।",
      prototypeBadge: "প্রোটোটাইপ সিমুলেশন",
      selectText: "একটি ছবি নির্বাচন করুন",
      uploadHelp: "ঐতিহাসিক পোর্ট্রেট প্রস্তাবিত",
      runAnalysis: "বিশ্লেষণ শুরু করুন",
      scanning: "ফিচার স্ক্যান করা হচ্ছে...",
      ethicalTitle: "নৈতিক সতর্কতা",
      ethicalText: "AI ফলাফল শুধুমাত্র পরামর্শ। প্রকৃত পরিচয় সনাক্তকরণের জন্য বিশেষজ্ঞ ইতিহাসবিদের যাচাই প্রয়োজন।",
      resultsTitle: "বিশ্লেষণের ফলাফল",
      emptyState: "বিশ্লেষণ শুরু করতে একটি ছবি আপলোড করুন",
      confidence: "AI কনফিডেন্স স্কোর",
      matches: "সম্ভাব্য আর্কাইভ ম্যাচ",
      noMatch: "বর্তমান ডিজিটাইজড আর্কাইভে সরাসরি কোনো মিল পাওয়া যায়নি।",
      contextTitle: "ঐতিহাসিক প্রেক্ষাপট বিশ্লেষণ",
      tagsTitle: "উৎপাদিত ট্যাগ",
      viewProfile: "প্রোফাইল দেখুন"
    },
    stories: {
      title: "মৌখিক ইতিহাস",
      subtitle: "যারা ইতিহাসের সাক্ষী ছিলেন তাদের কণ্ঠস্বর শুনুন।",
      readMore: "পুরো গল্প পড়ুন"
    },
    about: {
      title: "১৯৭১ সংরক্ষণ",
      description: "বাংলাদেশের মুক্তিযুদ্ধ অসীম ত্যাগ ও সাহসিকতার এক দীর্ঘগাথা। এই প্রকল্পটি আধুনিক কৃত্রিম বুদ্ধিমত্তা ব্যবহার করে ঐতিহাসিক ছবিগুলো বিশ্লেষণ, ট্যাগ এবং সংগঠিত করে নতুন প্রজন্মের কাছে ইতিহাস তুলে ধরছে।",
      pillar1: "সংরক্ষণ",
      pillar1Desc: "সময়ের গ্রাস থেকে রক্ষা করতে বিবর্ণ ছবিগুলো ডিজিটাইজ করা।",
      pillar2: "সনাক্তকরণ",
      pillar2Desc: "অজ্ঞাত বীরদের সনাক্ত করতে এবং তাদের পরিবারের সাথে সংযুক্ত করতে AI ব্যবহার করা।",
      pillar3: "শ্রদ্ধা",
      pillar3Desc: "প্রতিটি ছবি একজন শহীদের প্রাপ্য মর্যাদা ও সম্মানের সাথে পরিচালনা করা।",
      ethicsTitle: "নৈতিকতা ও দাবিত্যাগ",
      ethics1: "এটি একটি ধারণাগত প্রোটোটাইপ। এটি কোনো সরকারি ডাটাবেস নয়।",
      ethics2: "AI সীমাবদ্ধতা: স্বয়ংক্রিয় সনাক্তকরণ সম্ভাব্যতার উপর ভিত্তি করে। ভুল ফলাফল হতে পারে।",
      ethics3: "আমরা ভুক্তভোগীদের গোপনীয়তা এবং মর্যাদার প্রতি প্রতিশ্রুতিবদ্ধ।",
      credit: "ডিজাইন ও নির্মাণে",
      copyright: "বাংলাদেশ হেরিটেজ প্রজেক্ট © ২০২৫"
    }
  }
};
