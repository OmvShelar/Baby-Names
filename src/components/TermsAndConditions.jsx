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
  GavelOutlined,
  ArrowForward,
  ShieldOutlined,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SEO from './SEO';
import { useSiteData } from '../contexts/SiteDataContext';
import { VerifiedShieldIcon } from './icons/CustomIcons';

const SECTIONS = [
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
];

export default function TermsAndConditions() {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const custom = theme.palette.custom;
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const terms = siteData.terms;
  const dynamicSections = terms.sections || SECTIONS;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -110;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: { xs: 6, md: 10 } }}>
      <SEO
        title="Terms & Conditions | PickBaby Name Atelier"
        description="Read the Terms & Conditions, privacy-first local storage policy, and cultural/astrological disclaimers for PickBaby Name Atelier."
        keywords="PickBaby Name terms and conditions, privacy policy, baby names legal terms"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Terms & Conditions', url: '/terms' },
        ]}
      />

      {/* Editorial Legal Header */}
      <Box
        className="atelier-grid-bg"
        sx={{
          pt: { xs: 5, sm: 7 },
          pb: { xs: 5, sm: 7 },
          background: `linear-gradient(180deg, ${custom.heroGradientStart} 0%, ${custom.heroGradientEnd} 100%)`,
          borderBottom: `1px solid ${custom.borderLight}`,
        }}
      >
        <Container maxWidth="lg">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
              <Chip
                icon={<VerifiedShieldIcon size={15} color="#008CA8" />}
                label={terms.badge}
                sx={{
                  borderRadius: '2px',
                  bgcolor: alpha('#008CA8', 0.08),
                  border: '1px solid rgba(0, 174, 239, 0.3)',
                  color: isDark ? '#38BDF8' : '#008CA8',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  fontSize: '0.72rem',
                }}
              />
            </Box>

            <Typography
              variant="h1"
              align="center"
              sx={{
                fontFamily: '"Philosopher", "Marcellus", Georgia, serif',
                fontSize: { xs: '2.1rem', sm: '2.9rem', md: '3.4rem' },
                fontWeight: 700,
                mb: 1.5,
              }}
            >
              {terms.titlePrefix}{' '}
              <Box
                component="span"
                sx={{
                  fontStyle: 'italic',
                  color: '#E91E8E',
                }}
              >
                {terms.titleHighlight}
              </Box>
            </Typography>

            <Typography
              variant="body1"
              align="center"
              sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto', lineHeight: 1.7, mb: 2 }}
            >
              {terms.subtitle}
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center' }}>
              <Chip
                icon={<GavelOutlined sx={{ fontSize: 14 }} />}
                label={terms.effectiveDate}
                size="small"
                sx={{
                  borderRadius: '2px',
                  bgcolor: custom.cardWhite,
                  border: `1px solid ${custom.borderLight}`,
                  color: 'text.secondary',
                  fontWeight: 600,
                }}
              />
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Main Layout: Sticky Index (Desktop) + Sharp Legal Cards */}
      <Container maxWidth="lg" sx={{ mt: { xs: 4, md: 6 } }}>
        <Grid container spacing={4} alignItems="flex-start">
          {/* Quick Navigation Index */}
          <Grid item xs={12} md={4} sx={{ position: { md: 'sticky' }, top: { md: 115 } }}>
            <Paper
              elevation={0}
              className="luxury-corner-tick"
              sx={{
                p: { xs: 2.5, sm: 3 },
                bgcolor: custom.cardWhite,
                borderRadius: '2px',
                border: `1px solid ${custom.borderLight}`,
                borderTop: '3px solid #008CA8',
                boxShadow: custom.cardShadow,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <ShieldOutlined sx={{ fontSize: 18, color: '#008CA8' }} />
                <Typography
                  variant="overline"
                  sx={{ fontWeight: 800, letterSpacing: '0.15em', color: '#008CA8' }}
                >
                  CLAUSE INDEX
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.6 }}>
                {dynamicSections.map((sec) => (
                  <Button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    sx={{
                      justifyContent: 'flex-start',
                      textAlign: 'left',
                      py: 0.85,
                      px: 1.2,
                      borderRadius: '2px',
                      color: 'text.secondary',
                      fontSize: '0.84rem',
                      fontWeight: 500,
                      '&:hover': {
                        bgcolor: alpha('#008CA8', 0.08),
                        color: '#008CA8',
                      },
                    }}
                  >
                    <Box component="span" sx={{ color: '#E91E8E', fontWeight: 700, mr: 1.2, fontFamily: '"Philosopher", serif' }}>
                      {sec.num}
                    </Box>
                    {sec.title}
                  </Button>
                ))}
              </Box>

              <Divider sx={{ my: 2.2, borderColor: custom.borderLight }} />

              <Button
                fullWidth
                variant="outlined"
                endIcon={<ArrowForward sx={{ fontSize: 16 }} />}
                onClick={() => navigate('/about')}
                sx={{ borderRadius: '2px' }}
              >
                Read About Our Atelier
              </Button>
            </Paper>
          </Grid>

          {/* Clauses List */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {dynamicSections.map((sec, idx) => (
                <Paper
                  id={sec.id}
                  key={sec.id}
                  elevation={0}
                  sx={{
                    p: { xs: 2.6, sm: 3.5 },
                    bgcolor: custom.cardWhite,
                    borderRadius: '2px',
                    border: `1px solid ${custom.borderLight}`,
                    boxShadow: custom.cardShadow,
                    position: 'relative',
                    transition: 'border-color 0.2s ease',
                    '&:hover': {
                      borderColor: alpha('#008CA8', 0.45),
                    },
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      bottom: 0,
                      width: 3,
                      background: idx % 2 === 0
                        ? 'linear-gradient(180deg, #00AEEF 0%, #008CA8 100%)'
                        : 'linear-gradient(180deg, #FF2E93 0%, #E91E8E 100%)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.4, mb: 1.4 }}>
                    <Typography
                      sx={{
                        fontFamily: '"Philosopher", Georgia, serif',
                        fontWeight: 700,
                        fontSize: '1.15rem',
                        color: idx % 2 === 0 ? '#008CA8' : '#E91E8E',
                      }}
                    >
                      {sec.num}.
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        fontFamily: '"Philosopher", Georgia, serif',
                        fontWeight: 700,
                        fontSize: { xs: '1.22rem', sm: '1.38rem' },
                      }}
                    >
                      {sec.title}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
                    {sec.content.map((para, pIdx) => (
                      <Typography
                        key={pIdx}
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          lineHeight: 1.8,
                          fontSize: { xs: '0.9rem', sm: '0.95rem' },
                        }}
                      >
                        {para}
                      </Typography>
                    ))}
                  </Box>
                </Paper>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
