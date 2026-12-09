import React, { useState, useMemo } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardContent,
  alpha,
  useTheme,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Paper,
  IconButton,
  Tooltip,
  Divider,
} from '@mui/material';
import {
  Search,
  ArrowForward,
  ExpandMore,
  Check,
  Share,
  Close,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { namesDatabase } from '../data/data';
import { blogPosts } from '../data/blogsData';
import { useFavorites } from './ui/FavoritesProvider';
import BoyGirlShowcase from './ui/BoyGirlShowcase';
import NameCard from './NameCard';
import SEO from './SEO';
import {
  BrandCrestIcon,
  CrownPrinceIcon,
  PrincessTiaraIcon,
  VedicLotusIcon,
  ModernSparkleIcon,
  AstrologyCompassIcon,
  FeatherQuillIcon,
  AudioChimeIcon,
  FiligreeHeartIcon,
} from './icons/CustomIcons';

const fadeInUp = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.34, ease: 'easeOut' } },
};

const SPOTLIGHT_NAMES = [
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
];

const FAQ_LIST = [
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
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGender, setFilterGender] = useState('all');
  const [filterLetter, setFilterLetter] = useState('All');
  const [filterStyle, setFilterStyle] = useState('all');
  const [spotlightIdx, setSpotlightIdx] = useState(0);
  const [isSpeakingSpotlight, setIsSpeakingSpotlight] = useState(false);
  const [spotlightCopied, setSpotlightCopied] = useState(false);

  const { toggleFavorite, isFavorite } = useFavorites();
  const navigate = useNavigate();
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const custom = theme.palette.custom;

  const currentSpotlight = SPOTLIGHT_NAMES[spotlightIdx % SPOTLIGHT_NAMES.length];
  const isSpotlightGirl = currentSpotlight.gender === 'Girl';
  const spotlightColor = isSpotlightGirl ? '#E91E8E' : '#008CA8';

  const handleNextSpotlight = () => {
    setSpotlightIdx((prev) => (prev + 1) % SPOTLIGHT_NAMES.length);
  };

  const handleSpeakSpotlight = (e) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentSpotlight.name);
      utterance.rate = 0.85;
      utterance.pitch = 1.05;
      utterance.onend = () => setIsSpeakingSpotlight(false);
      setIsSpeakingSpotlight(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopySpotlight = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(currentSpotlight.name);
    setSpotlightCopied(true);
    setTimeout(() => setSpotlightCopied(false), 2000);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/boy-names?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const featuredRealms = [
    {
      num: '01',
      name: 'Royal Boy Names',
      desc: 'Noble, valorous & enduring titles crafted for your little prince — from Vedic classics to crisp modern favorites.',
      icon: <CrownPrinceIcon size={24} color="#008CA8" />,
      path: '/boy-names',
      count: '25,000+ Names',
      color: '#008CA8',
      bg: alpha('#008CA8', 0.08),
    },
    {
      num: '02',
      name: 'Graceful Girl Names',
      desc: 'Lyrical, poetic & Goddess Lakshmi virtues — luminous names with effortless pronunciation and timeless charm.',
      icon: <PrincessTiaraIcon size={24} color="#E91E8E" />,
      path: '/girl-names',
      count: '28,000+ Names',
      color: '#E91E8E',
      bg: alpha('#E91E8E', 0.08),
    },
  ];

  const secondaryRealms = [
    {
      num: '03',
      name: 'Vedic & Sanskrit',
      desc: 'Ancient sacred scriptures & spiritual roots',
      icon: <VedicLotusIcon size={22} color="#0D9488" />,
      path: '/indian-names',
      count: '18,000+',
      color: '#0D9488',
      bg: alpha('#0D9488', 0.08),
    },
    {
      num: '04',
      name: 'Modern & Global',
      desc: 'Crisp 2-syllable internationally fluent names',
      icon: <ModernSparkleIcon size={22} color="#00AEEF" />,
      path: '/modern-names',
      count: '10,000+',
      color: '#00AEEF',
      bg: alpha('#00AEEF', 0.08),
    },
    {
      num: '05',
      name: 'Zodiac & Nakshatra',
      desc: 'Birth syllables aligned to 27 Moon mansions',
      icon: <AstrologyCompassIcon size={22} color="#D97706" />,
      path: '/zodiac-names',
      count: '12,000+',
      color: '#D97706',
      bg: alpha('#D97706', 0.08),
    },
    {
      num: '06',
      name: 'Editorial Guides',
      desc: 'Naming rules, twin pairs & 2026 forecasts',
      icon: <FeatherQuillIcon size={22} color="#E91E8E" />,
      path: '/blogs',
      count: 'Curated',
      color: '#E91E8E',
      bg: alpha('#E91E8E', 0.08),
    },
  ];

  const allFlattenedNames = useMemo(() => {
    const list = [];
    const sourceCategories = ['Indian', 'Modern', 'Aries', 'Leo', 'Libra'];
    sourceCategories.forEach((catKey) => {
      const items = namesDatabase[catKey] || [];
      items.forEach((item) => {
        if (item.boy) {
          list.push({ name: item.boy, meaning: item.boy_meaning, gender: 'Boy', origin: catKey, zodiac: item.zodiac || 'Leo' });
        }
        if (item.girl) {
          list.push({ name: item.girl, meaning: item.girl_meaning, gender: 'Girl', origin: catKey, zodiac: item.zodiac || 'Libra' });
        }
      });
    });
    return list;
  }, []);

  const wizardResults = useMemo(() => {
    return allFlattenedNames
      .filter((item) => {
        if (filterGender !== 'all' && item.gender !== filterGender) return false;
        if (filterLetter !== 'All' && !item.name.toUpperCase().startsWith(filterLetter)) return false;
        if (filterStyle !== 'all') {
          if (filterStyle === 'Indian' && item.origin !== 'Indian') return false;
          if (filterStyle === 'Modern' && item.origin !== 'Modern') return false;
          if (filterStyle === 'Zodiac' && !['Aries', 'Leo', 'Libra'].includes(item.origin)) return false;
        }
        return true;
      })
      .slice(0, 6);
  }, [allFlattenedNames, filterGender, filterLetter, filterStyle]);

  const handleToggleFavorite = (name) => {
    toggleFavorite(name);
    if (!isFavorite(name)) {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#00AEEF', '#E91E8E', '#008CA8', '#D97706', '#0D9488'],
      });
    }
  };

  const homepageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': 'https://sweetbabynames.com/#website',
        url: 'https://sweetbabynames.com/',
        name: 'PickBaby Name',
        description: 'Discover 50,000+ auspicious boy and girl baby names with meanings, origins, and zodiac signs.',
        potentialAction: {
          '@type': 'SearchAction',
          target: 'https://sweetbabynames.com/boy-names?q={search_term_string}',
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_LIST.map((faq) => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a,
          },
        })),
      },
    ],
  };

  const featuredBlog = blogPosts[0];
  const sideBlogs = blogPosts.slice(1, 3);

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
      <SEO
        title="PickBaby Name (2026) | 50,000+ Unique Boy & Girl Names with Meanings, Zodiac & Origin"
        description="Find the perfect name for your little one. Explore 50,000+ auspicious, modern, Sanskrit, and astrological baby names for boys and girls with meanings, origins, and shortlist."
        keywords="PickBaby Name, baby names, boy names, girl names, indian baby names, modern baby names, sanskrit baby names, zodiac baby names, baby name meanings, twin names"
        canonical="https://sweetbabynames.com/"
        schema={homepageSchema}
      />

      {/* 1. MODERN ASYMMETRIC BENTO HERO */}
      <Box
        className="atelier-grid-bg"
        sx={{
          pt: { xs: 4, sm: 6, md: 7 },
          pb: { xs: 5, sm: 7, md: 8 },
          background: `radial-gradient(ellipse 65% 50% at 15% 0%, ${alpha('#00AEEF', 0.09)}, transparent), radial-gradient(ellipse 55% 45% at 90% 15%, ${alpha('#E91E8E', 0.07)}, transparent), linear-gradient(180deg, ${custom.heroGradientStart} 0%, ${custom.heroGradientEnd} 100%)`,
          borderBottom: `1px solid ${custom.borderLight}`,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 4, md: 5 }} alignItems="stretch">
            {/* Left Column: Editorial Headline + Command Search + Compact Metric Strip */}
            <Grid item xs={12} md={7} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
              >
                <motion.div variants={fadeInUp}>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 1.6,
                      py: 0.55,
                      borderRadius: '2px',
                      bgcolor: alpha('#008CA8', 0.08),
                      border: '1px solid rgba(0, 174, 239, 0.32)',
                      mb: 2.2,
                    }}
                  >
                    <BrandCrestIcon size={16} />
                    <Typography
                      variant="caption"
                      sx={{
                        fontFamily: '"Philosopher", Georgia, serif',
                        fontWeight: 700,
                        color: isDark ? '#38BDF8' : '#008CA8',
                        letterSpacing: '0.13em',
                        textTransform: 'uppercase',
                        fontSize: '0.7rem',
                      }}
                    >
                      PICKBABY NAME ATELIER • 2026 COMPENDIUM
                    </Typography>
                  </Box>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <Typography
                    variant="h1"
                    sx={{
                      fontSize: { xs: '2.15rem', sm: '3.2rem', md: '4rem' },
                      fontWeight: 700,
                      lineHeight: 1.1,
                      mb: 2,
                      fontFamily: '"Philosopher", "Marcellus", Georgia, serif',
                      letterSpacing: '-0.02em',
                      color: 'text.primary',
                    }}
                  >
                    A Sacred Name for Your{' '}
                    <Box
                      component="span"
                      sx={{
                        fontStyle: 'italic',
                        background: 'linear-gradient(135deg, #008CA8 0%, #00AEEF 42%, #E91E8E 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        display: 'inline-block',
                      }}
                    >
                      Little Miracle
                    </Box>
                  </Typography>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <Typography
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      mb: 3,
                      fontSize: { xs: '0.98rem', sm: '1.08rem' },
                      lineHeight: 1.7,
                      maxWidth: 560,
                    }}
                  >
                    Discover 50,000+ auspicious names steeped in Sanskrit etymology, celestial Rashi &amp; Nakshatra alignment, and effortless modern pronunciation.
                  </Typography>
                </motion.div>

                {/* Sharp Unified Command Search */}
                <motion.div variants={fadeInUp}>
                  <Paper
                    component="form"
                    elevation={0}
                    onSubmit={handleSearchSubmit}
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      alignItems: 'stretch',
                      maxWidth: 590,
                      p: 0.75,
                      gap: 0.75,
                      borderRadius: '2px',
                      bgcolor: custom.cardWhite,
                      border: `1px solid ${custom.borderLight}`,
                      boxShadow: custom.cardShadow,
                      mb: 2,
                    }}
                  >
                    <TextField
                      fullWidth
                      placeholder="Search name, meaning, or origin (e.g. Vihaan, Light, Sanskrit)..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      variant="standard"
                      InputProps={{
                        disableUnderline: true,
                        startAdornment: (
                          <InputAdornment position="start" sx={{ pl: 1.2 }}>
                            <Search sx={{ color: '#008CA8', fontSize: 20 }} />
                          </InputAdornment>
                        ),
                        endAdornment: searchQuery && (
                          <InputAdornment position="end">
                            <IconButton size="small" onClick={() => setSearchQuery('')} sx={{ p: 0.4 }}>
                              <Close sx={{ fontSize: 16 }} />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        justifyContent: 'center',
                        px: 0.5,
                        py: { xs: 1, sm: 0 },
                        '& .MuiInputBase-input': { fontSize: '0.94rem' },
                      }}
                    />
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{
                        px: 3.2,
                        py: 1.3,
                        fontSize: '0.86rem',
                        whiteSpace: 'nowrap',
                        borderRadius: '2px',
                        fontWeight: 700,
                      }}
                    >
                      Search Names
                    </Button>
                  </Paper>
                </motion.div>

                {/* Trending Quick Pills */}
                <motion.div variants={fadeInUp}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.7, flexWrap: 'wrap', mb: 3.5 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        letterSpacing: '0.1em',
                        color: custom.gold,
                        textTransform: 'uppercase',
                        mr: 0.4,
                      }}
                    >
                      Trending:
                    </Typography>
                    {['Aarav', 'Saanvi', 'Vihaan', 'Diya', 'Leo', 'Kiara', 'Advait'].map((tr) => (
                      <Chip
                        key={tr}
                        label={tr}
                        size="small"
                        clickable
                        onClick={() => navigate(`/boy-names?q=${tr}`)}
                        sx={{
                          borderRadius: '2px',
                          height: 24,
                          fontSize: '0.73rem',
                          bgcolor: custom.cardWhite,
                          color: 'text.secondary',
                          border: `1px solid ${custom.borderLight}`,
                          '&:hover': {
                            bgcolor: alpha('#008CA8', 0.1),
                            color: '#008CA8',
                            borderColor: '#008CA8',
                          },
                          transition: 'all 0.16s ease',
                        }}
                      />
                    ))}
                  </Box>
                </motion.div>
              </motion.div>

              {/* Sharp 3-Cell Metric Strip anchored at bottom of left hero */}
              <Grid container spacing={1.5}>
                {[
                  { val: '50,000+', lbl: 'Verified Names', color: '#008CA8' },
                  { val: '27', lbl: 'Lunar Nakshatras', color: '#D97706' },
                  { val: '4.98 ★', lbl: '250k+ Parents', color: '#E91E8E' },
                ].map((m) => (
                  <Grid item xs={4} key={m.lbl}>
                    <Box
                      sx={{
                        p: { xs: 1.4, sm: 1.8 },
                        bgcolor: custom.cardWhite,
                        border: `1px solid ${custom.borderLight}`,
                        borderLeft: `3px solid ${m.color}`,
                        borderRadius: '2px',
                      }}
                    >
                      <Typography
                        sx={{
                          fontFamily: '"Philosopher", Georgia, serif',
                          fontWeight: 700,
                          fontSize: { xs: '1.05rem', sm: '1.3rem' },
                          color: 'text.primary',
                          lineHeight: 1.1,
                        }}
                      >
                        {m.val}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'text.secondary',
                          fontSize: { xs: '0.65rem', sm: '0.74rem' },
                          display: 'block',
                          mt: 0.3,
                        }}
                      >
                        {m.lbl}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Right Column: Modern Bento Spotlight + Quick Gender Jump Tiles */}
            <Grid item xs={12} md={5}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8, height: '100%' }}>
                {/* Primary Spotlight Bento Cell */}
                <Paper
                  elevation={0}
                  className="luxury-corner-tick luxury-gold-aura"
                  sx={{
                    p: { xs: 2.6, sm: 3.2 },
                    bgcolor: custom.cardWhite,
                    borderRadius: '2px',
                    border: `1px solid ${alpha(spotlightColor, 0.35)}`,
                    borderTop: `3px solid ${spotlightColor}`,
                    position: 'relative',
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.8 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <ModernSparkleIcon size={14} color="#00AEEF" />
                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 800,
                            letterSpacing: '0.12em',
                            textTransform: 'uppercase',
                            fontSize: '0.68rem',
                            color: spotlightColor,
                          }}
                        >
                          LIVE SPOTLIGHT
                        </Typography>
                      </Box>
                      <Button
                        size="small"
                        onClick={handleNextSpotlight}
                        sx={{
                          py: 0.25,
                          px: 1,
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          borderRadius: '2px',
                          color: '#008CA8',
                          border: `1px solid ${alpha('#008CA8', 0.35)}`,
                          '&:hover': { bgcolor: alpha('#008CA8', 0.08) },
                        }}
                      >
                        ROLL NEXT ✦
                      </Button>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 0.5 }}>
                      <Typography
                        variant="h2"
                        sx={{
                          fontFamily: '"Philosopher", Georgia, serif',
                          fontWeight: 700,
                          fontSize: { xs: '2.1rem', sm: '2.6rem' },
                          color: spotlightColor,
                          lineHeight: 1.08,
                        }}
                      >
                        {currentSpotlight.name}
                      </Typography>

                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <Tooltip title={isSpeakingSpotlight ? 'Playing...' : 'Pronounce'}>
                          <IconButton size="small" onClick={handleSpeakSpotlight} sx={{ borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                            <AudioChimeIcon size={16} color={isSpeakingSpotlight ? '#00AEEF' : custom.gold} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={spotlightCopied ? 'Copied!' : 'Copy'}>
                          <IconButton size="small" onClick={handleCopySpotlight} sx={{ borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                            {spotlightCopied ? <Check sx={{ fontSize: 15, color: 'success.main' }} /> : <Share sx={{ fontSize: 15 }} />}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={isFavorite(currentSpotlight.name) ? 'Saved' : 'Shortlist'}>
                          <IconButton
                            size="small"
                            onClick={() => handleToggleFavorite(currentSpotlight.name)}
                            sx={{
                              borderRadius: '2px',
                              border: `1px solid ${isFavorite(currentSpotlight.name) ? alpha('#E91E8E', 0.45) : custom.borderLight}`,
                              bgcolor: isFavorite(currentSpotlight.name) ? alpha('#E91E8E', 0.08) : 'transparent',
                            }}
                          >
                            <FiligreeHeartIcon size={16} color="#E91E8E" filled={Boolean(isFavorite(currentSpotlight.name))} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>

                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1.6 }}>
                      Pronounced: <Box component="span" sx={{ fontStyle: 'italic', fontWeight: 600 }}>{currentSpotlight.phonetic}</Box> • {currentSpotlight.origin}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',
                        fontStyle: 'italic',
                        fontSize: '1.12rem',
                        color: 'text.secondary',
                        lineHeight: 1.48,
                        borderLeft: `2px solid ${alpha(custom.gold, 0.55)}`,
                        pl: 1.5,
                        mb: 2.2,
                      }}
                    >
                      “{currentSpotlight.meaning}”
                    </Typography>
                  </Box>

                  <Grid container spacing={1}>
                    {[
                      { k: 'Nakshatra', v: currentSpotlight.nakshatra },
                      { k: 'Rashi', v: currentSpotlight.zodiac },
                      { k: 'Virtue', v: currentSpotlight.virtue },
                      { k: 'Numerology', v: `No. ${currentSpotlight.luckyNumber}` },
                    ].map((spec) => (
                      <Grid item xs={6} key={spec.k}>
                        <Box sx={{ p: 1, borderRadius: '2px', bgcolor: alpha('#008CA8', 0.04), border: `1px solid ${custom.borderSubtle}` }}>
                          <Typography variant="caption" sx={{ color: 'text.tertiary', fontSize: '0.64rem', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block' }}>
                            {spec.k}
                          </Typography>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.82rem' }}>
                            {spec.v}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Paper>

                {/* Bottom Bento Row: Two Quick-Jump Realm Tiles */}
                <Grid container spacing={1.8}>
                  <Grid item xs={6}>
                    <Paper
                      elevation={0}
                      onClick={() => navigate('/boy-names')}
                      sx={{
                        p: 2,
                        cursor: 'pointer',
                        borderRadius: '2px',
                        bgcolor: custom.cardWhite,
                        border: `1px solid ${custom.borderLight}`,
                        borderTop: '2.5px solid #008CA8',
                        transition: 'all 0.2s ease',
                        '&:hover': { borderColor: '#008CA8', transform: 'translateY(-2px)', boxShadow: custom.cardShadow },
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.8 }}>
                        <CrownPrinceIcon size={18} color="#008CA8" />
                        <ArrowForward sx={{ fontSize: 15, color: '#008CA8' }} />
                      </Box>
                      <Typography variant="subtitle2" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: '0.98rem' }}>
                        Boy Names
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        25,000+ curated
                      </Typography>
                    </Paper>
                  </Grid>
                  <Grid item xs={6}>
                    <Paper
                      elevation={0}
                      onClick={() => navigate('/girl-names')}
                      sx={{
                        p: 2,
                        cursor: 'pointer',
                        borderRadius: '2px',
                        bgcolor: custom.cardWhite,
                        border: `1px solid ${custom.borderLight}`,
                        borderTop: '2.5px solid #E91E8E',
                        transition: 'all 0.2s ease',
                        '&:hover': { borderColor: '#E91E8E', transform: 'translateY(-2px)', boxShadow: custom.cardShadow },
                      }}
                    >
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.8 }}>
                        <PrincessTiaraIcon size={18} color="#E91E8E" />
                        <ArrowForward sx={{ fontSize: 15, color: '#E91E8E' }} />
                      </Box>
                      <Typography variant="subtitle2" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: '0.98rem' }}>
                        Girl Names
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        28,000+ curated
                      </Typography>
                    </Paper>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 2. ASYMMETRIC BENTO GRID: CURATED REALMS */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="overline" sx={{ color: '#008CA8', letterSpacing: '0.18em', fontWeight: 800, display: 'block', mb: 0.6 }}>
              CURATED CATALOGUES
            </Typography>
            <Typography variant="h2" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: { xs: '1.85rem', md: '2.5rem' } }}>
              Explore by Naming Realm
            </Typography>
          </Box>
          <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 420 }}>
            Structured collections spanning Vedic scriptures, contemporary global picks, and astrological Rashi syllables.
          </Typography>
        </Box>

        {/* Top Row: 2 Wide Featured Bento Cards */}
        <Grid container spacing={2.5} sx={{ mb: 2.5 }}>
          {featuredRealms.map((cat) => (
            <Grid item xs={12} md={6} key={cat.name}>
              <Card
                onClick={() => navigate(cat.path)}
                className="luxury-corner-tick"
                sx={{
                  cursor: 'pointer',
                  p: { xs: 3, sm: 3.8 },
                  borderRadius: '2px',
                  bgcolor: custom.cardWhite,
                  border: `1px solid ${custom.borderLight}`,
                  borderLeft: `4px solid ${cat.color}`,
                  boxShadow: custom.cardShadow,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: custom.cardHoverShadow,
                    borderColor: cat.color,
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                      <Box sx={{ p: 1, borderRadius: '2px', bgcolor: cat.bg, display: 'flex' }}>{cat.icon}</Box>
                      <Typography variant="caption" sx={{ fontWeight: 800, letterSpacing: '0.14em', color: cat.color }}>
                        REALM {cat.num}
                      </Typography>
                    </Box>
                    <Chip label={cat.count} size="small" sx={{ borderRadius: '2px', bgcolor: cat.bg, color: cat.color, fontWeight: 700 }} />
                  </Box>
                  <Typography variant="h4" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, mb: 1, fontSize: { xs: '1.45rem', sm: '1.7rem' } }}>
                    {cat.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65, mb: 2.5 }}>
                    {cat.desc}
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: cat.color, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 0.6, fontSize: '0.82rem' }}>
                  Browse Collection <ArrowForward sx={{ fontSize: 15 }} />
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Bottom Row: 4 Compact Bento Cards */}
        <Grid container spacing={2.5}>
          {secondaryRealms.map((cat) => (
            <Grid item xs={12} sm={6} md={3} key={cat.name}>
              <Card
                onClick={() => navigate(cat.path)}
                sx={{
                  cursor: 'pointer',
                  p: 2.8,
                  borderRadius: '2px',
                  bgcolor: custom.cardWhite,
                  border: `1px solid ${custom.borderLight}`,
                  borderTop: `2.5px solid ${cat.color}`,
                  boxShadow: custom.cardShadow,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  '&:hover': {
                    transform: 'translateY(-3px)',
                    boxShadow: custom.cardHoverShadow,
                    borderColor: cat.color,
                  },
                }}
              >
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.8 }}>
                    <Box sx={{ p: 0.8, borderRadius: '2px', bgcolor: cat.bg, display: 'flex' }}>{cat.icon}</Box>
                    <Typography variant="caption" sx={{ fontWeight: 700, color: cat.color }}>
                      {cat.count}
                    </Typography>
                  </Box>
                  <Typography variant="h6" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, mb: 0.8, fontSize: '1.12rem' }}>
                    {cat.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.84rem', lineHeight: 1.55, mb: 2 }}>
                    {cat.desc}
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: cat.color, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                  Explore <ArrowForward sx={{ fontSize: 13 }} />
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* 3. MODERN SPLIT-RAIL LIVE NAME FINDER */}
      <Box sx={{ bgcolor: custom.sectionAlt, py: { xs: 6, md: 9 }, borderTop: `1px solid ${custom.borderLight}`, borderBottom: `1px solid ${custom.borderLight}` }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 4 }}>
            <Typography variant="overline" sx={{ color: '#E91E8E', letterSpacing: '0.16em', fontWeight: 800, display: 'block', mb: 0.6 }}>
              INSTANT MATCH ATELIER
            </Typography>
            <Typography variant="h2" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: { xs: '1.85rem', md: '2.45rem' }, mb: 0.8 }}>
              Interactive Name Finder
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 540 }}>
              Filter by gender, initial syllable, and lineage in real time.
            </Typography>
          </Box>

          <Grid container spacing={3} alignItems="flex-start">
            {/* Left Filter Rail */}
            <Grid item xs={12} md={3}>
              <Paper
                elevation={0}
                sx={{
                  p: 2.5,
                  borderRadius: '2px',
                  bgcolor: custom.cardWhite,
                  border: `1px solid ${custom.borderLight}`,
                  borderTop: '3px solid #008CA8',
                  position: { md: 'sticky' },
                  top: { md: 88 },
                }}
              >
                <Box sx={{ mb: 2.4 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#008CA8', display: 'block', mb: 1, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Gender Realm
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.6, flexWrap: 'wrap' }}>
                    {[
                      { id: 'all', label: 'All' },
                      { id: 'Boy', label: 'Boy' },
                      { id: 'Girl', label: 'Girl' },
                    ].map((g) => (
                      <Chip
                        key={g.id}
                        label={g.label}
                        clickable
                        onClick={() => setFilterGender(g.id)}
                        sx={{
                          flex: 1,
                          borderRadius: '2px',
                          bgcolor: filterGender === g.id ? '#008CA8' : 'transparent',
                          color: filterGender === g.id ? '#FFFFFF' : 'text.primary',
                          border: `1px solid ${filterGender === g.id ? '#008CA8' : custom.borderLight}`,
                          fontWeight: 700,
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                <Divider sx={{ my: 2, borderColor: custom.borderSubtle }} />

                <Box sx={{ mb: 2.4 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#008CA8', display: 'block', mb: 1, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Initial Letter
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 0.6, flexWrap: 'wrap' }}>
                    {['All', 'A', 'S', 'V', 'R', 'M', 'K', 'D'].map((ltr) => (
                      <Chip
                        key={ltr}
                        label={ltr}
                        size="small"
                        clickable
                        onClick={() => setFilterLetter(ltr)}
                        sx={{
                          borderRadius: '2px',
                          bgcolor: filterLetter === ltr ? '#E91E8E' : 'transparent',
                          color: filterLetter === ltr ? '#FFFFFF' : 'text.primary',
                          border: `1px solid ${filterLetter === ltr ? '#E91E8E' : custom.borderLight}`,
                          fontWeight: 700,
                          minWidth: 32,
                        }}
                      />
                    ))}
                  </Box>
                </Box>

                <Divider sx={{ my: 2, borderColor: custom.borderSubtle }} />

                <Box sx={{ mb: 2.4 }}>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#008CA8', display: 'block', mb: 1, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                    Heritage &amp; Vibe
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.7 }}>
                    {[
                      { id: 'all', label: 'All Styles' },
                      { id: 'Indian', label: 'Sanskrit & Vedic' },
                      { id: 'Modern', label: 'Modern & Global' },
                      { id: 'Zodiac', label: 'Zodiac & Rashi' },
                    ].map((st) => (
                      <Button
                        key={st.id}
                        size="small"
                        onClick={() => setFilterStyle(st.id)}
                        sx={{
                          justifyContent: 'flex-start',
                          borderRadius: '2px',
                          px: 1.4,
                          py: 0.7,
                          bgcolor: filterStyle === st.id ? alpha('#008CA8', 0.1) : 'transparent',
                          color: filterStyle === st.id ? '#008CA8' : 'text.secondary',
                          border: `1px solid ${filterStyle === st.id ? alpha('#008CA8', 0.4) : 'transparent'}`,
                          fontWeight: filterStyle === st.id ? 700 : 500,
                        }}
                      >
                        {st.label}
                      </Button>
                    ))}
                  </Box>
                </Box>

                <Button
                  fullWidth
                  variant="outlined"
                  endIcon={<ArrowForward sx={{ fontSize: 15 }} />}
                  onClick={() => navigate(filterGender === 'Girl' ? '/girl-names' : '/boy-names')}
                  sx={{ borderRadius: '2px', py: 1 }}
                >
                  Open Full Directory
                </Button>
              </Paper>
            </Grid>

            {/* Right Results Grid */}
            <Grid item xs={12} md={9}>
              {wizardResults.length === 0 ? (
                <Paper sx={{ p: 5, textAlign: 'center', borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                  <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', mb: 1 }}>
                    No exact matches for that combination
                  </Typography>
                  <Button
                    variant="outlined"
                    onClick={() => {
                      setFilterGender('all');
                      setFilterLetter('All');
                      setFilterStyle('all');
                    }}
                  >
                    Reset Filters
                  </Button>
                </Paper>
              ) : (
                <Grid container spacing={2.2}>
                  {wizardResults.map((item, idx) => (
                    <Grid item xs={12} sm={6} lg={4} key={`${item.name}-${idx}`}>
                      <NameCard
                        name={item.name}
                        meaning={item.meaning}
                        gender={item.gender}
                        origin={item.origin}
                        zodiac={item.zodiac}
                        isFavorite={isFavorite(item.name)}
                        onToggleFavorite={handleToggleFavorite}
                        index={idx}
                      />
                    </Grid>
                  ))}
                </Grid>
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 4. BOY & GIRL REALM SHOWCASE */}
      <BoyGirlShowcase />

      {/* 5. EDITORIAL MAGAZINE BLOG BENTO */}
      <Box sx={{ bgcolor: custom.sectionAlt, py: { xs: 6, md: 9 }, borderTop: `1px solid ${custom.borderLight}`, borderBottom: `1px solid ${custom.borderLight}` }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="overline" sx={{ color: custom.gold, letterSpacing: '0.16em', fontWeight: 800, display: 'block', mb: 0.6 }}>
                EDITORIAL COMPENDIUM
              </Typography>
              <Typography variant="h2" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: { xs: '1.85rem', md: '2.45rem' } }}>
                Latest from Our Naming Atelier
              </Typography>
            </Box>
            <Button endIcon={<ArrowForward sx={{ fontSize: 16 }} />} onClick={() => navigate('/blogs')} sx={{ borderRadius: '2px', fontWeight: 700 }}>
              View All Articles
            </Button>
          </Box>

          <Grid container spacing={2.5} alignItems="stretch">
            {/* Featured Large Editorial Card */}
            {featuredBlog && (
              <Grid item xs={12} md={6}>
                <Card
                  onClick={() => navigate(`/blogs/${featuredBlog.slug}`)}
                  sx={{
                    cursor: 'pointer',
                    borderRadius: '2px',
                    bgcolor: custom.cardWhite,
                    border: `1px solid ${custom.borderLight}`,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    boxShadow: custom.cardShadow,
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: custom.cardHoverShadow,
                      borderColor: '#008CA8',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={featuredBlog.featuredImage}
                    alt={featuredBlog.title}
                    sx={{ width: '100%', height: { xs: 200, sm: 250 }, objectFit: 'cover' }}
                  />
                  <CardContent sx={{ p: { xs: 2.5, sm: 3.2 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                      <Chip label={featuredBlog.tags[0]} size="small" sx={{ borderRadius: '2px', bgcolor: alpha('#008CA8', 0.08), color: '#008CA8', fontWeight: 700 }} />
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>{featuredBlog.readTime}</Typography>
                    </Box>
                    <Typography variant="h4" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: { xs: '1.3rem', sm: '1.5rem' }, mb: 1.2, lineHeight: 1.28 }}>
                      {featuredBlog.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2.5, flexGrow: 1, lineHeight: 1.65 }}>
                      {featuredBlog.excerpt}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#008CA8', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 0.6 }}>
                      Read Featured Guide <ArrowForward sx={{ fontSize: 13 }} />
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            )}

            {/* Right Column: Two Stacked Horizontal Cards */}
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, height: '100%' }}>
                {sideBlogs.map((post) => (
                  <Card
                    key={post.id}
                    onClick={() => navigate(`/blogs/${post.slug}`)}
                    sx={{
                      cursor: 'pointer',
                      borderRadius: '2px',
                      bgcolor: custom.cardWhite,
                      border: `1px solid ${custom.borderLight}`,
                      flex: 1,
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      overflow: 'hidden',
                      boxShadow: custom.cardShadow,
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: custom.cardHoverShadow,
                        borderColor: '#E91E8E',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={post.featuredImage}
                      alt={post.title}
                      sx={{ width: { xs: '100%', sm: 190 }, height: { xs: 160, sm: 'auto' }, objectFit: 'cover', flexShrink: 0 }}
                    />
                    <CardContent sx={{ p: 2.5, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1 }}>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                          <Chip label={post.tags[0]} size="small" sx={{ borderRadius: '2px', bgcolor: alpha('#E91E8E', 0.08), color: '#E91E8E', fontWeight: 700 }} />
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>{post.readTime}</Typography>
                        </Box>
                        <Typography variant="h6" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: '1.08rem', mb: 0.8, lineHeight: 1.3 }}>
                          {post.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.84rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {post.excerpt}
                        </Typography>
                      </Box>
                      <Typography variant="caption" sx={{ color: '#E91E8E', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 0.5, mt: 1.5 }}>
                        Read Article <ArrowForward sx={{ fontSize: 12 }} />
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 6. PARENT VOICES & SPLIT FAQ SECTION */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        {/* Compact Parent Voices Strip */}
        <Grid container spacing={2.5} sx={{ mb: { xs: 6, md: 9 } }}>
          {[
            {
              quote: 'Finding Vihaan’s name with its exact Rohini Nakshatra syllable was effortless. The pronunciation audio gave our family confidence.',
              parent: 'Priya & Rohan M.',
              meta: 'London • Chose Vihaan',
              accent: '#008CA8',
            },
            {
              quote: 'The Twin Harmony pairing gave us Aarav & Aanya. The meanings complement each other like sacred poetry.',
              parent: 'Ananya & Vikram K.',
              meta: 'Mumbai • Chose Aarav & Aanya',
              accent: '#E91E8E',
            },
            {
              quote: 'Architectural, sharp, and deeply authentic. Not just another generic list, but a true heritage atelier.',
              parent: 'Sneha & David S.',
              meta: 'New York • Chose Kiara',
              accent: '#D97706',
            },
          ].map((t, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '2px',
                  bgcolor: custom.cardWhite,
                  border: `1px solid ${custom.borderLight}`,
                  borderTop: `2.5px solid ${t.accent}`,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: '"Cormorant Garamond", Georgia, serif',
                    fontStyle: 'italic',
                    fontSize: '1.08rem',
                    lineHeight: 1.55,
                    color: 'text.secondary',
                    mb: 2,
                  }}
                >
                  “{t.quote}”
                </Typography>
                <Box sx={{ pt: 1.5, borderTop: `1px solid ${custom.borderSubtle}` }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.86rem' }}>
                    {t.parent}
                  </Typography>
                  <Typography variant="caption" sx={{ color: t.accent, fontWeight: 600 }}>
                    {t.meta}
                  </Typography>
                </Box>
              </Paper>
            </Grid>
          ))}
        </Grid>

        {/* Split-Column FAQ */}
        <Grid container spacing={4} alignItems="flex-start">
          <Grid item xs={12} md={5}>
            <Typography variant="overline" sx={{ color: '#008CA8', letterSpacing: '0.16em', fontWeight: 800, display: 'block', mb: 0.8 }}>
              FREQUENTLY ASKED QUESTIONS
            </Typography>
            <Typography variant="h2" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: { xs: '1.85rem', md: '2.35rem' }, mb: 1.5 }}>
              Everything You Need to Know
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 3 }}>
              Answers to common questions about baby naming, Vedic Rashi syllables, pronunciation tools, and saving your shortlist.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button variant="outlined" endIcon={<ArrowForward sx={{ fontSize: 15 }} />} onClick={() => navigate('/about')} sx={{ borderRadius: '2px' }}>
                About Our Atelier
              </Button>
              <Button variant="text" onClick={() => navigate('/terms')} sx={{ borderRadius: '2px', color: 'text.secondary' }}>
                Terms &amp; Conditions
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4 }}>
              {FAQ_LIST.map((faq, i) => (
                <Accordion
                  key={i}
                  elevation={0}
                  sx={{
                    bgcolor: custom.cardWhite,
                    border: `1px solid ${custom.borderLight}`,
                    borderRadius: '2px !important',
                    '&::before': { display: 'none' },
                    overflow: 'hidden',
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMore sx={{ color: '#008CA8' }} />} sx={{ px: 2.5, py: 0.6 }}>
                    <Typography variant="subtitle1" sx={{ fontWeight: 700, fontSize: '0.96rem', fontStyle: 'normal', fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
                      {faq.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ px: 2.5, pb: 2.4, pt: 0 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: '0.9rem' }}>
                      {faq.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
