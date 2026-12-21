import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Chip,
  Divider,
  Button,
  useTheme,
  alpha,
} from '@mui/material';
import { Gavel, ArrowForward } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSiteData } from '../contexts/SiteDataContext';
import SEO from './SEO';

export default function PrivacyPolicy() {
  const theme = useTheme();
  const custom = theme.palette.custom;
  const navigate = useNavigate();
  const { siteData } = useSiteData();
  const email = siteData.footer?.email || 'pickbabyname@gmail.com';
  const phone = siteData.footer?.phone || '(+91) 9284042921';
  const siteUrl = siteData.seo?.siteUrl || 'https://www.pickbabyname10.in';

  const sections = [
    {
      num: '01',
      title: 'Information We Collect & Local Storage',
      content: [
        `PickBaby Name Atelier (${siteUrl}) is designed to be browsed freely without requiring account registration. Your Favorites Shortlist and Light/Dark theme preference are stored locally in your browser via localStorage so your shortlist remains private on your device.`,
        'When you contact us directly via email or WhatsApp, we only use the details you voluntarily share to respond to your baby-naming inquiry.',
      ],
    },
    {
      num: '02',
      title: 'Google AdSense & Third-Party Advertising Cookies',
      content: [
        'We use or plan to use Google AdSense to display advertisements on our website. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to this website or other websites on the internet.',
        'Google’s use of advertising cookies enables it and its partners to serve ads to our visitors based on their visit to PickBaby Name Atelier and/or other sites on the internet.',
        'You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or by visiting www.aboutads.info to opt out of third-party vendors’ use of cookies for personalized advertising.',
      ],
    },
    {
      num: '03',
      title: 'Log Files & Analytics',
      content: [
        'Like most standard websites, our hosting providers and analytics tools may automatically record non-identifying technical information such as browser type, device type, referring pages, and timestamps to maintain site security, performance, and reliability.',
      ],
    },
    {
      num: '04',
      title: 'External Links',
      content: [
        'Our articles and footer include links to external platforms such as WhatsApp and social media channels. We are not responsible for the privacy practices or content of third-party websites.',
      ],
    },
    {
      num: '05',
      title: 'Children’s Privacy',
      content: [
        'PickBaby Name Atelier is an informational resource intended for expecting parents, families, and adults. We do not knowingly collect personally identifiable information from children under the age of 13.',
      ],
    },
    {
      num: '06',
      title: 'Consent & Contact Information',
      content: [
        'By using our website, you consent to this Privacy Policy and agree to its terms.',
        `If you have any questions about this Privacy Policy or wish to request any clarification, please contact us at ${email} or ${phone}.`,
      ],
    },
  ];

  return (
    <Box sx={{ bgcolor: 'background.default', minHeight: '100vh', pb: 10 }}>
      <SEO
        title="Privacy Policy & Advertising Disclosure | PickBaby Name"
        description="Read the Privacy Policy, cookie usage, and Google AdSense advertising disclosure for PickBaby Name Atelier."
        keywords="PickBaby Name privacy policy, Google AdSense cookies, baby names privacy"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Privacy Policy', url: '/privacy-policy' },
        ]}
      />

      <Box
        sx={{
          py: { xs: 5.5, md: 8 },
          borderBottom: `1px solid ${custom.borderLight}`,
          background: `linear-gradient(180deg, ${custom.heroGradientStart} 0%, ${custom.heroGradientEnd} 100%)`,
        }}
      >
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Chip
            icon={<Gavel sx={{ fontSize: 15, color: '#008CA8' }} />}
            label="PRIVACY & ADSENSE DISCLOSURE"
            sx={{
              mb: 2,
              borderRadius: '2px',
              bgcolor: alpha('#008CA8', 0.08),
              color: '#008CA8',
              fontWeight: 700,
              letterSpacing: '0.1em',
              fontSize: '0.72rem',
            }}
          />

          <Typography
            variant="h1"
            sx={{
              fontFamily: '"Philosopher", Georgia, serif',
              fontSize: { xs: '2.1rem', md: '3rem' },
              fontWeight: 700,
              mb: 1.5,
            }}
          >
            Privacy <Box component="span" sx={{ color: '#E91E8E' }}>Policy</Box>
          </Typography>

          <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 640, mx: 'auto', lineHeight: 1.75 }}>
            How PickBaby Name Atelier handles local storage, cookies, and third-party advertising services such as Google AdSense.
          </Typography>

          <Typography variant="caption" sx={{ display: 'block', mt: 2, color: 'text.secondary', fontWeight: 600 }}>
            Last Updated: December 2026
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="md" sx={{ mt: 6 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {sections.map((section) => (
            <Paper
              key={section.num}
              elevation={0}
              sx={{
                p: { xs: 3, md: 4 },
                borderRadius: '2px',
                bgcolor: custom.cardWhite,
                border: `1px solid ${custom.borderLight}`,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                <Typography
                  sx={{
                    fontFamily: '"Philosopher", serif',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: '#008CA8',
                  }}
                >
                  {section.num}.
                </Typography>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                  {section.title}
                </Typography>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {section.content.map((para, idx) => (
                <Typography
                  key={idx}
                  variant="body2"
                  sx={{
                    color: 'text.secondary',
                    lineHeight: 1.85,
                    fontSize: '0.95rem',
                    mb: idx < section.content.length - 1 ? 1.5 : 0,
                  }}
                >
                  {para}
                </Typography>
              ))}
            </Paper>
          ))}
        </Box>

        <Paper
          elevation={0}
          sx={{
            mt: 5,
            p: 3.5,
            borderRadius: '2px',
            bgcolor: alpha('#008CA8', 0.04),
            border: `1px solid ${alpha('#008CA8', 0.25)}`,
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
              Need help or have privacy questions?
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Reach our atelier at {email} or explore our Terms &amp; Conditions.
            </Typography>
          </Box>
          <Button
            variant="contained"
            endIcon={<ArrowForward />}
            onClick={() => navigate('/terms')}
            sx={{ borderRadius: '2px', flexShrink: 0 }}
          >
            Terms &amp; Conditions
          </Button>
        </Paper>
      </Container>
    </Box>
  );
}
