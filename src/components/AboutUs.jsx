import React from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  Chip,
  alpha,
  useTheme,
  Divider,
} from '@mui/material';
import {
  ArrowForward,
  Check,
  VerifiedOutlined,
  AutoAwesomeOutlined,
  PublicOutlined,
  MailOutline,
  PhoneOutlined,
  LocationOnOutlined,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SEO from './SEO';
import { useSiteData } from '../contexts/SiteDataContext';
import {
  BrandCrestIcon,
  VedicLotusIcon,
  AstrologyCompassIcon,
  ModernSparkleIcon,
  CrownPrinceIcon,
  PrincessTiaraIcon,
  VerifiedShieldIcon,
  FiligreeHeartIcon,
} from './icons/CustomIcons';

const fadeInUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.36, ease: 'easeOut' } },
};

const PILLARS = [
  {
    num: '01',
    title: 'Vedic & Sanskrit Precision',
    desc: 'Every traditional name is researched for authentic Sanskrit roots, accurate phonetic pronunciation, and enduring spiritual significance.',
    icon: <VedicLotusIcon size={24} color="#0D9488" />,
    accent: '#0D9488',
  },
  {
    num: '02',
    title: 'Celestial Rashi & Nakshatra',
    desc: 'Rooted in Jyotish Shastra, we map auspicious starting syllables (Aksharas) across 12 zodiac signs and 27 lunar mansions.',
    icon: <AstrologyCompassIcon size={24} color="#D97706" />,
    accent: '#D97706',
  },
  {
    num: '03',
    title: 'Global Modern Fluency',
    desc: 'Curated for modern cosmopolitan families—crisp, melodious names that feel effortless across borders while honoring heritage.',
    icon: <ModernSparkleIcon size={24} color="#00AEEF" />,
    accent: '#00AEEF',
  },
];

const STATS = [
  { value: '50,000+', label: 'Verified Baby Names', accent: '#008CA8' },
  { value: '27', label: 'Lunar Nakshatras Mapped', accent: '#D97706' },
  { value: '250,000+', label: 'Expecting Parents Guided', accent: '#E91E8E' },
  { value: '100%', label: 'Private & Free Shortlist', accent: '#0D9488' },
];

const PROMISES = [
  'Authentic etymology and clear, verified meanings without filler.',
  'Built-in voice pronunciation chimes so you can hear every syllable aloud.',
  'Zero-friction Favorites Shortlist stored privately on your own device.',
  'Instant WhatsApp & share-ready cards for partners and elders.',
  'Dedicated editorial guides covering 2026 trends, twin pairs, and Vedic traditions.',
  'Personal concierge guidance from our Kolhapur-based naming atelier.',
];

export default function AboutUs() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const custom = theme.palette.custom;
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const about = siteData.about;
  const footer = siteData.footer;

  const pillarIcons = [
    <VedicLotusIcon size={24} color="#0D9488" />,
    <AstrologyCompassIcon size={24} color="#D97706" />,
    <ModernSparkleIcon size={24} color="#00AEEF" />,
  ];
  const dynamicPillars = (about.pillars || PILLARS).map((p, idx) => ({
    ...p,
    icon: pillarIcons[idx % pillarIcons.length],
  }));
  const dynamicStats = about.stats || STATS;
  const dynamicPromises = about.promises || PROMISES;

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <SEO
        title="About Us | PickBaby Name Atelier — Our Heritage & Naming Philosophy"
        description="Learn about PickBaby Name Atelier: our mission to unite Vedic Sanskrit heritage, Jyotish Rashi wisdom, and contemporary global elegance for expecting parents."
        keywords="About PickBaby Name, baby naming atelier, sanskrit baby names research, vedic naming philosophy"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'About Us', url: '/about' },
        ]}
      />

      {/* Editorial Hero Header */}
      <Box
        className="atelier-grid-bg"
        sx={{
          pt: { xs: 5, sm: 7, md: 9 },
          pb: { xs: 6, sm: 8, md: 9 },
          background: `radial-gradient(ellipse 70% 50% at 50% -10%, ${alpha('#00AEEF', 0.1)}, transparent), linear-gradient(180deg, ${custom.heroGradientStart} 0%, ${custom.heroGradientEnd} 100%)`,
          borderBottom: `1px solid ${custom.borderLight}`,
          position: 'relative',
        }}
      >
        <Container maxWidth="lg">
          <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.08 } } }}>
            <motion.div variants={fadeInUp}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2.2 }}>
                <Box
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    px: 2,
                    py: 0.6,
                    borderRadius: '2px',
                    bgcolor: alpha('#008CA8', 0.08),
                    border: '1px solid rgba(0, 174, 239, 0.35)',
                  }}
                >
                  <BrandCrestIcon size={17} />
                  <Typography
                    variant="caption"
                    sx={{
                      fontFamily: '"Philosopher", Georgia, serif',
                      fontWeight: 700,
                      color: isDark ? '#38BDF8' : '#008CA8',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      fontSize: '0.72rem',
                    }}
                  >
                    {about.eyebrow}
                  </Typography>
                </Box>
              </Box>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Typography
                variant="h1"
                align="center"
                sx={{
                  fontSize: { xs: '2.1rem', sm: '3rem', md: '3.7rem' },
                  fontWeight: 700,
                  lineHeight: 1.14,
                  mb: 2.2,
                  maxWidth: 880,
                  mx: 'auto',
                  fontFamily: '"Philosopher", "Marcellus", Georgia, serif',
                }}
              >
                {about.headlinePrefix}{' '}
                <Box
                  component="span"
                  sx={{
                    fontStyle: 'italic',
                    background: 'linear-gradient(135deg, #008CA8 0%, #00AEEF 45%, #E91E8E 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {about.headlineHighlight}
                </Box>
              </Typography>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Typography
                variant="body1"
                align="center"
                sx={{
                  color: 'text.secondary',
                  maxWidth: 700,
                  mx: 'auto',
                  fontSize: { xs: '1rem', sm: '1.12rem' },
                  lineHeight: 1.75,
                }}
              >
                {about.intro}
              </Typography>
            </motion.div>
          </motion.div>
        </Container>
      </Box>

      {/* Sharp Stat Strip */}
      <Container maxWidth="lg" sx={{ mt: { xs: -3, md: -4 }, position: 'relative', zIndex: 2 }}>
        <Grid container spacing={2}>
          {dynamicStats.map((stat) => (
            <Grid item xs={6} md={3} key={stat.label}>
              <Paper
                elevation={0}
                className="luxury-corner-tick"
                sx={{
                  p: { xs: 2.2, sm: 3 },
                  bgcolor: custom.cardWhite,
                  borderRadius: '2px',
                  border: `1px solid ${custom.borderLight}`,
                  borderTop: `3px solid ${stat.accent}`,
                  boxShadow: custom.cardShadow,
                  textAlign: 'center',
                  height: '100%',
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Philosopher", Georgia, serif',
                    fontWeight: 700,
                    fontSize: { xs: '1.65rem', sm: '2.2rem' },
                    color: stat.accent,
                    lineHeight: 1.1,
                    mb: 0.6,
                  }}
                >
                  {stat.value}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.secondary',
                    fontWeight: 600,
                    fontSize: { xs: '0.72rem', sm: '0.8rem' },
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Three Pillars of Curation */}
      <Container maxWidth="lg" sx={{ mt: { xs: 6, md: 9 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 5.5 } }}>
          <Typography
            variant="overline"
            sx={{ color: '#008CA8', fontWeight: 800, letterSpacing: '0.18em', display: 'block', mb: 1 }}
          >
            OUR METHODOLOGY
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: '"Philosopher", Georgia, serif',
              fontSize: { xs: '1.85rem', sm: '2.4rem', md: '2.75rem' },
              fontWeight: 700,
              mb: 1.2,
            }}
          >
            Three Pillars of Nomenclature
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 600, mx: 'auto' }}>
            Every name in our compendium is evaluated through heritage, celestial harmony, and contemporary grace.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {dynamicPillars.map((pillar) => (
            <Grid item xs={12} md={4} key={pillar.num}>
              <Paper
                elevation={0}
                className="luxury-corner-tick"
                sx={{
                  p: { xs: 3, sm: 3.6 },
                  height: '100%',
                  bgcolor: custom.cardWhite,
                  borderRadius: '2px',
                  border: `1px solid ${custom.borderLight}`,
                  borderTop: `3px solid ${pillar.accent}`,
                  boxShadow: custom.cardShadow,
                  transition: 'all 0.24s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: custom.cardHoverShadow,
                    borderColor: pillar.accent,
                  },
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '2px',
                      bgcolor: alpha(pillar.accent, 0.09),
                      border: `1px solid ${alpha(pillar.accent, 0.25)}`,
                    }}
                  >
                    {pillar.icon}
                  </Box>
                  <Typography
                    sx={{
                      fontFamily: '"Philosopher", Georgia, serif',
                      fontWeight: 700,
                      fontSize: '1.4rem',
                      color: alpha(pillar.accent, 0.45),
                    }}
                  >
                    {pillar.num}
                  </Typography>
                </Box>

                <Typography
                  variant="h5"
                  sx={{
                    fontFamily: '"Philosopher", Georgia, serif',
                    fontWeight: 700,
                    mb: 1.2,
                    fontSize: '1.35rem',
                  }}
                >
                  {pillar.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, fontSize: '0.94rem' }}>
                  {pillar.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Atelier Promise & Concierge Section */}
      <Container maxWidth="lg" sx={{ mt: { xs: 6, md: 9 } }}>
        <Grid container spacing={4} alignItems="stretch">
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4.5 },
                height: '100%',
                bgcolor: custom.cardWhite,
                borderRadius: '2px',
                border: `1px solid ${custom.borderLight}`,
                boxShadow: custom.cardShadow,
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: 'linear-gradient(90deg, #00AEEF 0%, #E91E8E 100%)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                <VerifiedShieldIcon size={20} color="#008CA8" />
                <Typography
                  variant="overline"
                  sx={{ color: '#008CA8', fontWeight: 800, letterSpacing: '0.16em' }}
                >
                  THE PICKBABY STANDARD
                </Typography>
              </Box>

              <Typography
                variant="h3"
                sx={{
                  fontFamily: '"Philosopher", Georgia, serif',
                  fontSize: { xs: '1.75rem', sm: '2.15rem' },
                  fontWeight: 700,
                  mb: 2,
                }}
              >
                {about.standardTitle}
              </Typography>

              <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.75 }}>
                {about.standardDesc}
              </Typography>

              <Grid container spacing={1.8}>
                {dynamicPromises.map((item, idx) => (
                  <Grid item xs={12} sm={6} key={idx}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.2 }}>
                      <Box
                        sx={{
                          mt: 0.3,
                          width: 20,
                          height: 20,
                          flexShrink: 0,
                          borderRadius: '2px',
                          bgcolor: alpha('#008CA8', 0.1),
                          border: `1px solid ${alpha('#008CA8', 0.3)}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Check sx={{ fontSize: 13, color: '#008CA8' }} />
                      </Box>
                      <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.6, fontSize: '0.88rem' }}>
                        {item}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              className="luxury-corner-tick luxury-gold-aura"
              sx={{
                p: { xs: 3, sm: 4.5 },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                bgcolor: isDark ? '#111F2D' : '#F8FAFC',
                borderRadius: '2px',
                border: `1px solid ${alpha('#E91E8E', 0.3)}`,
                borderTop: '3px solid #E91E8E',
              }}
            >
              <Box>
                <Chip
                  icon={<FiligreeHeartIcon size={14} color="#E91E8E" filled />}
                  label="ATELIER CONCIERGE"
                  size="small"
                  sx={{
                    borderRadius: '2px',
                    bgcolor: alpha('#E91E8E', 0.08),
                    color: '#E91E8E',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    mb: 2,
                  }}
                />
                <Typography
                  variant="h4"
                  sx={{
                    fontFamily: '"Philosopher", Georgia, serif',
                    fontWeight: 700,
                    mb: 1.5,
                    fontSize: { xs: '1.5rem', sm: '1.8rem' },
                  }}
                >
                  {about.conciergeTitle}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75, mb: 3 }}>
                  {about.conciergeDesc}
                </Typography>

                <Divider sx={{ borderColor: custom.borderLight, mb: 2.5 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.6, mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                    <PhoneOutlined sx={{ fontSize: 18, color: '#008CA8' }} />
                    <Typography variant="body2" component="a" href={footer.phoneHref} sx={{ color: 'text.primary', textDecoration: 'none', fontWeight: 600, '&:hover': { color: '#008CA8' } }}>
                      {footer.phone}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                    <MailOutline sx={{ fontSize: 18, color: '#E91E8E' }} />
                    <Typography variant="body2" component="a" href={footer.emailHref} sx={{ color: 'text.primary', textDecoration: 'none', fontWeight: 600, '&:hover': { color: '#E91E8E' } }}>
                      {footer.email}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.4 }}>
                    <LocationOnOutlined sx={{ fontSize: 18, color: '#D97706' }} />
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      {footer.location}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  startIcon={<CrownPrinceIcon size={16} color="#FFFFFF" />}
                  onClick={() => navigate('/boy-names')}
                  sx={{ flex: 1, minWidth: 140 }}
                >
                  Boy Names
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<PrincessTiaraIcon size={16} color="#E91E8E" />}
                  onClick={() => navigate('/girl-names')}
                  sx={{
                    flex: 1,
                    minWidth: 140,
                    borderColor: '#E91E8E',
                    color: '#E91E8E',
                    '&:hover': { borderColor: '#BD106F', bgcolor: alpha('#E91E8E', 0.08) },
                  }}
                >
                  Girl Names
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
