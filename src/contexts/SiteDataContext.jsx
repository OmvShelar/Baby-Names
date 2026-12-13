import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { namesDatabase as initialNamesDatabase, genderCategories as initialGenderCategories } from '../data/data';
import { blogPosts as initialBlogPosts, blogCategories as initialBlogCategories } from '../data/blogsData';

const STORAGE_KEY = 'pickbaby_site_data_v1';

export const DEFAULT_SITE_DATA = {
  admin: {
    passcode: '2026',
    geminiApiKey: '',
  },
  branding: {
    brandPart1: 'Pick',
    brandPart2: 'Baby',
    brandPart3: 'Name',
    tagline: 'Name Atelier',
    whatsappNumber: '+917796196502',
    whatsappMessage: 'Hello, I would like guidance on choosing a baby name',
  },
  seo: {
    defaultTitle: 'PickBaby Name (2026) | 50,000+ Unique Baby Names with Meanings, Zodiac & Origin',
    defaultDescription:
      'Explore 50,000+ auspicious, modern, Sanskrit, and astrological baby names for boys and girls with PickBaby Name. Detailed meanings, origins, zodiac (rashi) signs, and personalized favorites shortlist.',
    defaultKeywords:
      'PickBaby Name, baby names, boy names, girl names, indian baby names, modern baby names, sanskrit baby names, zodiac baby names, rashi baby names, 2026 baby names, baby name meanings, twin baby names',
    siteUrl: 'https://sweetbabynames.com',
    defaultImage: 'https://sweetbabynames.com/logo.png',
  },
  home: {
    eyebrow: 'PICKBABY NAME ATELIER • 2026 COMPENDIUM',
    headlinePrefix: 'A Sacred Name for Your',
    headlineHighlight: 'Little Miracle',
    subtitle:
      'Discover 50,000+ auspicious names steeped in Sanskrit etymology, celestial Rashi & Nakshatra alignment, and effortless modern pronunciation.',
    searchPlaceholder: 'Search name, meaning, or origin (e.g. Vihaan, Light, Sanskrit)...',
    searchButtonLabel: 'Search Names',
    trendingTags: ['Aarav', 'Saanvi', 'Vihaan', 'Diya', 'Leo', 'Kiara', 'Advait'],
    metrics: [
      { val: '50,000+', lbl: 'Verified Names', color: '#008CA8' },
      { val: '27', lbl: 'Lunar Nakshatras', color: '#D97706' },
      { val: '4.98 ★', lbl: '250k+ Parents', color: '#E91E8E' },
    ],
    spotlightNames: [
      {
        name: 'Vihaan',
        phonetic: 'Vee - haan',
        gender: 'Boy',
        meaning: 'First ray of the auspicious morning dawn; dawn of hope',
        origin: 'Sanskrit',
        nakshatra: 'Rohini',
        zodiac: 'Taurus',
        luckyNumber: 1,
        virtue: 'Radiant Dawn',
      },
      {
        name: 'Saanvi',
        phonetic: 'Sahn - vee',
        gender: 'Girl',
        meaning: 'Goddess Lakshmi; divine abundance, sacred beauty & fortune',
        origin: 'Sanskrit',
        nakshatra: 'Ashwini',
        zodiac: 'Aries',
        luckyNumber: 6,
        virtue: 'Auspicious Grace',
      },
      {
        name: 'Aarav',
        phonetic: 'Ah - ruhv',
        gender: 'Boy',
        meaning: 'Peaceful, calm, and imbued with serene contemplative wisdom',
        origin: 'Sanskrit',
        nakshatra: 'Swati',
        zodiac: 'Libra',
        luckyNumber: 7,
        virtue: 'Inner Tranquility',
      },
      {
        name: 'Kiara',
        phonetic: 'Kee - ah - rah',
        gender: 'Girl',
        meaning: 'Luminous, pure, bright and cherished like a sparkling jewel',
        origin: 'Modern',
        nakshatra: 'Magha',
        zodiac: 'Leo',
        luckyNumber: 7,
        virtue: 'Celestial Light',
      },
      {
        name: 'Advait',
        phonetic: 'Uhd - vayt',
        gender: 'Boy',
        meaning: 'Unique, non-dual; cosmic unity beyond comparison',
        origin: 'Sanskrit',
        nakshatra: 'Revati',
        zodiac: 'Pisces',
        luckyNumber: 9,
        virtue: 'Divine Oneness',
      },
      {
        name: 'Diya',
        phonetic: 'Dee - yah',
        gender: 'Girl',
        meaning: 'The sacred radiant lamp that dispels darkness and brings joy',
        origin: 'Indian',
        nakshatra: 'Uttara Phalguni',
        zodiac: 'Leo',
        luckyNumber: 2,
        virtue: 'Eternal Light',
      },
    ],
    featuredRealms: [
      {
        num: '01',
        name: 'Royal Boy Names',
        desc: 'Noble, valorous & enduring titles crafted for your little prince — from Vedic classics to crisp modern favorites.',
        path: '/boy-names',
        count: '25,000+ Names',
        color: '#008CA8',
      },
      {
        num: '02',
        name: 'Graceful Girl Names',
        desc: 'Lyrical, poetic & Goddess Lakshmi virtues — luminous names with effortless pronunciation and timeless charm.',
        path: '/girl-names',
        count: '28,000+ Names',
        color: '#E91E8E',
      },
    ],
    secondaryRealms: [
      {
        num: '03',
        name: 'Vedic & Sanskrit',
        desc: 'Ancient sacred scriptures & spiritual roots',
        path: '/indian-names',
        count: '18,000+',
        color: '#0D9488',
      },
      {
        num: '04',
        name: 'Modern & Global',
        desc: 'Crisp 2-syllable internationally fluent names',
        path: '/modern-names',
        count: '10,000+',
        color: '#00AEEF',
      },
      {
        num: '05',
        name: 'Zodiac & Nakshatra',
        desc: 'Birth syllables aligned to 27 Moon mansions',
        path: '/zodiac-names',
        count: '12,000+',
        color: '#D97706',
      },
      {
        num: '06',
        name: 'Editorial Guides',
        desc: 'Naming rules, twin pairs & 2026 forecasts',
        path: '/blogs',
        count: 'Curated',
        color: '#E91E8E',
      },
    ],
    testimonials: [
      {
        quote:
          'Finding Vihaan’s name with its exact Rohini Nakshatra syllable was effortless. The pronunciation audio gave our family confidence.',
        parent: 'Priya & Rohan M.',
        meta: 'London • Chose Vihaan',
        accent: '#008CA8',
      },
      {
        quote:
          'The Twin Harmony pairing gave us Aarav & Aanya. The meanings complement each other like sacred poetry.',
        parent: 'Ananya & Vikram K.',
        meta: 'Mumbai • Chose Aarav & Aanya',
        accent: '#E91E8E',
      },
      {
        quote:
          'Architectural, sharp, and deeply authentic. Not just another generic list, but a true heritage atelier.',
        parent: 'Sneha & David S.',
        meta: 'New York • Chose Kiara',
        accent: '#D97706',
      },
    ],
    faqs: [
      {
        q: 'How do I choose the best baby name for my newborn?',
        a: 'Start by deciding what values resonate with your family: cultural heritage, modern brevity, astrological alignment (Rashi/Nakshatra), or unique spiritual meanings. Test candidate names aloud with your family name, check monograms and initials, and keep a shortlist of 2-3 favorites to decide on delivery day.',
      },
      {
        q: 'What are the top trending baby boy and girl names for 2026?',
        a: 'For baby boys, top trending names include Vihaan (Morning dawn), Aarav (Peaceful), Leo (Courageous), Advait (Unique), and Noah (Rest). For baby girls, popular picks include Saanvi (Goddess Lakshmi), Diya (Light), Myra (Sweet wonder), Aria (Melody), and Kiara (Bright gem).',
      },
      {
        q: 'How does Vedic Astrology (Rashi & Nakshatra) naming work?',
        a: 'In Vedic tradition, the Moon’s exact position at the time of birth determines the child’s Moon sign (Rashi) and lunar mansion (Nakshatra). Each Nakshatra quarter has specific auspicious starting sounds (Aksharas), believed to bring harmony and positive energy to the child’s life.',
      },
      {
        q: 'Can I shortlist and share my favorite names with my partner?',
        a: 'Yes! Simply click the heart icon on any baby name card to add it to your Favorites. Your favorites are saved automatically and can be reviewed, organized, or shared via WhatsApp with your partner and family anytime.',
      },
    ],
  },
  showcase: {
    eyebrow: 'Curated Compendium • Royal Nomenclature',
    boySamples: [
      { name: 'Aarav', meaning: 'Peaceful, calm & wisdom', origin: 'Sanskrit', zodiac: 'Libra', luckyNumber: 7, popularRank: '#1 Trending' },
      { name: 'Vihaan', meaning: 'First ray of the morning sun', origin: 'Sanskrit', zodiac: 'Aries', luckyNumber: 1, popularRank: '#2 Trending' },
      { name: 'Leo', meaning: 'Courageous lion, inner strength', origin: 'Latin', zodiac: 'Leo', luckyNumber: 5, popularRank: '#3 Trending' },
      { name: 'Arjun', meaning: 'Bright, shining & victorious', origin: 'Indian', zodiac: 'Leo', luckyNumber: 9, popularRank: '#4 Trending' },
      { name: 'Reyansh', meaning: 'A ray of celestial divine light', origin: 'Sanskrit', zodiac: 'Sagittarius', luckyNumber: 3, popularRank: '#5 Trending' },
    ],
    girlSamples: [
      { name: 'Saanvi', meaning: 'Goddess Lakshmi, auspicious fortune', origin: 'Sanskrit', zodiac: 'Aries', luckyNumber: 6, popularRank: '#1 Trending' },
      { name: 'Myra', meaning: 'Sweet nectar, admirable wonder', origin: 'Modern', zodiac: 'Leo', luckyNumber: 4, popularRank: '#2 Trending' },
      { name: 'Diya', meaning: 'Radiant lamp, eternal light', origin: 'Indian', zodiac: 'Leo', luckyNumber: 2, popularRank: '#3 Trending' },
      { name: 'Ananya', meaning: 'Matchless, one-of-a-kind beauty', origin: 'Sanskrit', zodiac: 'Libra', luckyNumber: 8, popularRank: '#4 Trending' },
      { name: 'Kiara', meaning: 'Precious, sparkling & clear', origin: 'Modern', zodiac: 'Leo', luckyNumber: 7, popularRank: '#5 Trending' },
    ],
    twinPairs: [
      { boy: 'Aarav', boyMeaning: 'Peaceful', girl: 'Aanya', girlMeaning: 'Gracious', bond: 'Peace & Grace' },
      { boy: 'Vihaan', boyMeaning: 'Morning Dawn', girl: 'Diya', girlMeaning: 'Radiant Light', bond: 'Dawn & Radiance' },
      { boy: 'Kabir', boyMeaning: 'Great & Noble', girl: 'Kiara', girlMeaning: 'Precious Gem', bond: 'Noble & Precious' },
      { boy: 'Leo', boyMeaning: 'Brave Lion', girl: 'Maya', girlMeaning: 'Cosmic Magic', bond: 'Bravery & Magic' },
    ],
  },
  about: {
    eyebrow: 'THE ATELIER STORY • EST. KOLHAPUR, INDIA',
    headlinePrefix: 'Crafting Timeless Identities for',
    headlineHighlight: "Life's Greatest Blessings",
    intro:
      'PickBaby Name Atelier was founded with a singular devotion: to replace cluttered, unverified baby-name lists with a refined, culturally grounded sanctuary where expecting parents discover names rich in meaning, melody, and destiny.',
    stats: [
      { value: '50,000+', label: 'Verified Baby Names', accent: '#008CA8' },
      { value: '27', label: 'Lunar Nakshatras Mapped', accent: '#D97706' },
      { value: '250,000+', label: 'Expecting Parents Guided', accent: '#E91E8E' },
      { value: '100%', label: 'Private & Free Shortlist', accent: '#0D9488' },
    ],
    pillars: [
      {
        num: '01',
        title: 'Vedic & Sanskrit Precision',
        desc: 'Every traditional name is researched for authentic Sanskrit roots, accurate phonetic pronunciation, and enduring spiritual significance.',
        accent: '#0D9488',
      },
      {
        num: '02',
        title: 'Celestial Rashi & Nakshatra',
        desc: 'Rooted in Jyotish Shastra, we map auspicious starting syllables (Aksharas) across 12 zodiac signs and 27 lunar mansions.',
        accent: '#D97706',
      },
      {
        num: '03',
        title: 'Global Modern Fluency',
        desc: 'Curated for modern cosmopolitan families—crisp, melodious names that feel effortless across borders while honoring heritage.',
        accent: '#00AEEF',
      },
    ],
    standardTitle: 'Why Discerning Parents Trust Our Atelier',
    standardDesc:
      "Choosing a child's name is one of the first and most enduring gifts a parent bestows. We honor that milestone with calm, ad-light, deeply researched tools designed for couples and families.",
    promises: [
      'Authentic etymology and clear, verified meanings without filler.',
      'Built-in voice pronunciation chimes so you can hear every syllable aloud.',
      'Zero-friction Favorites Shortlist stored privately on your own device.',
      'Instant WhatsApp & share-ready cards for partners and elders.',
      'Dedicated editorial guides covering 2026 trends, twin pairs, and Vedic traditions.',
      'Personal concierge guidance from our Kolhapur-based naming atelier.',
    ],
    conciergeTitle: 'Personal Naming Guidance',
    conciergeDesc:
      'Looking for a custom sibling pairing, Nakshatra-specific suggestion, or help refining your shortlist? Reach our naming desk directly.',
  },
  terms: {
    badge: 'ATELIER GOVERNANCE & LEGAL',
    titlePrefix: 'Terms &',
    titleHighlight: 'Conditions',
    subtitle:
      'Clear, transparent guidelines governing your use of the PickBaby Name Atelier compendium, favorites shortlist, and editorial resources.',
    effectiveDate: 'Effective & Last Updated: December 2026',
    sections: [
      {
        id: 'acceptance',
        num: '01',
        title: 'Acceptance of Terms',
        content: [
          'Welcome to PickBaby Name Atelier ("we," "our," or "us"). By accessing or using our website, name compendium, editorial guides, or concierge links, you agree to be bound by these Terms & Conditions.',
          'If you do not agree with any part of these terms, please discontinue use of the website. We may update these terms periodically to reflect improvements in our services or legal requirements.',
        ],
      },
      {
        id: 'usage',
        num: '02',
        title: 'Permitted Use of the Compendium',
        content: [
          'PickBaby Name Atelier is provided for personal, non-commercial family research and baby-naming inspiration. You may browse names, listen to phonetic pronunciations, save favorites to your personal shortlist, and share individual names with family members.',
          'Automated scraping, bulk harvesting of our database, framing, or republishing our curated editorial articles and name datasets for commercial redistribution without prior written consent is strictly prohibited.',
        ],
      },
      {
        id: 'disclaimer',
        num: '03',
        title: 'Cultural, Etymological & Astrological Disclaimer',
        content: [
          'Our meanings, Sanskrit roots, Rashi (moon sign), Nakshatra, and numerology notes are compiled from traditional lexicons and cultural references for informational and inspirational purposes.',
          'While we strive for scholarly accuracy, linguistic interpretations vary across regions and traditions. Astrological and Rashi insights are not a substitute for formal religious ceremonies, personal pandit consultations, or legal naming advice.',
        ],
      },
      {
        id: 'privacy',
        num: '04',
        title: 'Favorites Shortlist & Local Storage Privacy',
        content: [
          'Your Favorites Shortlist and theme preferences (Light/Dark mode) are stored locally in your browser via localStorage so your list remains fast, private, and available without requiring an account.',
          'Clearing your browser data or switching devices may reset your local shortlist. We do not sell personal browsing data to third-party data brokers.',
        ],
      },
      {
        id: 'intellectual-property',
        num: '05',
        title: 'Intellectual Property & Brand Assets',
        content: [
          'All original editorial articles, custom iconography, brand typography lockups, visual layouts, and the PickBaby Name Atelier name and crest are protected by applicable copyright and intellectual property laws.',
          'Individual historical or traditional names themselves belong to shared human heritage; however, our curated descriptions, structure, and software presentation remain the property of PickBaby Name Atelier.',
        ],
      },
      {
        id: 'third-party',
        num: '06',
        title: 'Third-Party Links & Concierge Channels',
        content: [
          'Our website may include links to external platforms such as WhatsApp, social media channels, or email clients to help you share names or contact our concierge.',
          'We are not responsible for the privacy practices, availability, or content of third-party platforms once you leave PickBaby Name Atelier.',
        ],
      },
      {
        id: 'liability',
        num: '07',
        title: 'Limitation of Liability',
        content: [
          'PickBaby Name Atelier is provided on an "as-is" and "as-available" basis. To the fullest extent permitted by law, we disclaim all warranties, express or implied, regarding uninterrupted availability or absolute completeness of any entry.',
          'In no event shall PickBaby Name Atelier or its contributors be liable for any indirect, incidental, or consequential damages arising from your use of the site.',
        ],
      },
      {
        id: 'contact',
        num: '08',
        title: 'Governing Law & Contact',
        content: [
          'These Terms & Conditions are governed by the laws of India, with jurisdiction in Kolhapur, Maharashtra.',
          'For questions regarding these terms, permissions, or data concerns, please contact our atelier at pickbabyname@gmail.com or (+91) 7796196502.',
        ],
      },
    ],
  },
  footer: {
    description:
      'Curating meaningful nomenclature steeped in Vedic heritage, planetary constellations, and modern global sophistication for the next generation.',
    phone: '(+91) 7796196502',
    phoneHref: 'tel:+917796196502',
    email: 'pickbabyname@gmail.com',
    emailHref: 'mailto:pickbabyname@gmail.com',
    location: 'Kolhapur, Maharashtra, India',
    facebookUrl: 'https://facebook.com',
    twitterUrl: 'https://twitter.com',
    instagramUrl: 'https://instagram.com',
    whatsappUrl: 'https://wa.me/+917796196502',
    copyrightText: 'PickBaby Name Atelier. Crafted for discerning parents worldwide.',
  },
  genderCategories: initialGenderCategories,
  namesDatabase: initialNamesDatabase,
  blogCategories: initialBlogCategories,
  blogPosts: initialBlogPosts,
};

function mergeWithDefaults(parsed) {
  if (!parsed || typeof parsed !== 'object') return DEFAULT_SITE_DATA;
  return {
    ...DEFAULT_SITE_DATA,
    ...parsed,
    admin: { ...DEFAULT_SITE_DATA.admin, ...(parsed.admin || {}) },
    branding: { ...DEFAULT_SITE_DATA.branding, ...(parsed.branding || {}) },
    seo: { ...DEFAULT_SITE_DATA.seo, ...(parsed.seo || {}) },
    home: { ...DEFAULT_SITE_DATA.home, ...(parsed.home || {}) },
    showcase: { ...DEFAULT_SITE_DATA.showcase, ...(parsed.showcase || {}) },
    about: { ...DEFAULT_SITE_DATA.about, ...(parsed.about || {}) },
    terms: { ...DEFAULT_SITE_DATA.terms, ...(parsed.terms || {}) },
    footer: { ...DEFAULT_SITE_DATA.footer, ...(parsed.footer || {}) },
    genderCategories: parsed.genderCategories || DEFAULT_SITE_DATA.genderCategories,
    namesDatabase: parsed.namesDatabase || DEFAULT_SITE_DATA.namesDatabase,
    blogCategories: parsed.blogCategories || DEFAULT_SITE_DATA.blogCategories,
    blogPosts: parsed.blogPosts || DEFAULT_SITE_DATA.blogPosts,
  };
}

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [siteData, setSiteData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return mergeWithDefaults(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Failed to parse saved site data:', e);
    }
    return DEFAULT_SITE_DATA;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    } catch (e) {
      console.warn('Failed to save site data:', e);
    }
  }, [siteData]);

  const updateSection = useCallback((sectionKey, value) => {
    setSiteData((prev) => ({
      ...prev,
      [sectionKey]: typeof value === 'function' ? value(prev[sectionKey]) : value,
    }));
  }, []);

  const resetAllData = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSiteData(DEFAULT_SITE_DATA);
  }, []);

  const importAllData = useCallback((jsonObj) => {
    setSiteData(mergeWithDefaults(jsonObj));
  }, []);

  return (
    <SiteDataContext.Provider
      value={{
        siteData,
        setSiteData,
        updateSection,
        resetAllData,
        importAllData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
