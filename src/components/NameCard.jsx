import React, { useState } from 'react';
import {
  Box,
  Typography,
  Chip,
  IconButton,
  alpha,
  useTheme,
  Tooltip,
} from '@mui/material';
import {
  Share,
  Check,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CrownPrinceIcon,
  PrincessTiaraIcon,
  AudioChimeIcon,
  FiligreeHeartIcon,
  VedicLotusIcon,
  AstrologyCompassIcon,
  ModernSparkleIcon,
} from './icons/CustomIcons';

export default function NameCard({
  name,
  meaning,
  gender,
  origin,
  zodiac,
  popularity,
  isFavorite,
  onToggleFavorite,
  delay = 0,
  index = 0,
}) {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const custom = theme.palette.custom;

  const [copied, setCopied] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const genderLower = (gender || '').toLowerCase();
  const isGirl = genderLower.includes('girl') || genderLower.includes('feminine') || genderLower.includes('female');
  const accentColor = isGirl ? '#E91E8E' : '#008CA8'; // Authentic Magenta vs Authentic Cyan
  const accentBg = isGirl ? alpha('#E91E8E', 0.08) : alpha('#008CA8', 0.08);

  const handleSpeak = (e) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(name);
      utterance.rate = 0.85;
      utterance.pitch = 1.05;
      utterance.onend = () => setIsPlaying(false);
      setIsPlaying(true);
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCopy = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(name);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleHeartClick = (e) => {
    e.stopPropagation();
    onToggleFavorite?.(name);
    if (!isFavorite) {
      confetti({
        particleCount: 65,
        spread: 55,
        origin: { y: 0.7 },
        colors: isGirl ? ['#FF2E93', '#E91E8E', '#00AEEF'] : ['#00AEEF', '#008CA8', '#E91E8E'],
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: delay + (index % 12) * 0.03, ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      style={{ height: '100%' }}
    >
      <Box
        className="luxury-corner-tick"
        sx={{
          p: { xs: 2.2, sm: 2.8 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: custom.cardWhite,
          borderRadius: '2px', // Sharp architectural lines
          border: `1px solid ${isFavorite ? alpha(accentColor, 0.5) : custom.borderLight}`,
          boxShadow: custom.cardShadow,
          position: 'relative',
          transition: 'all 0.24s cubic-bezier(0.4, 0, 0.2, 1)',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: 2.5,
            background: isGirl
              ? 'linear-gradient(90deg, #FF2E93 0%, #E91E8E 100%)'
              : 'linear-gradient(90deg, #00AEEF 0%, #008CA8 100%)',
            opacity: isFavorite ? 1 : 0.65,
            transition: 'opacity 0.2s ease',
          },
          '&:hover': {
            boxShadow: custom.cardHoverShadow,
            borderColor: accentColor,
            '&::before': { opacity: 1 },
          },
        }}
      >
        {/* Top Micro-Meta Row */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 1, mb: 1.6, pb: 1.1, borderBottom: `1px solid ${custom.borderSubtle}` }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, minWidth: 0 }}>
            <Box
              sx={{
                width: 7,
                height: 7,
                flexShrink: 0,
                bgcolor: accentColor,
              }}
            />
            <Typography
              variant="caption"
              sx={{
                fontWeight: 700,
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: accentColor,
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {gender || 'Name'}{origin ? ` • ${origin}` : ''}
            </Typography>
          </Box>

          {/* Action Icons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, flexShrink: 0 }}>
            <Tooltip title={isPlaying ? 'Pronouncing...' : `Listen: pronunciation of "${name}"`}>
              <IconButton
                size="small"
                onClick={handleSpeak}
                sx={{
                  p: 0.5,
                  borderRadius: '2px',
                  bgcolor: isPlaying ? accentBg : 'transparent',
                  '&:hover': { bgcolor: accentBg },
                }}
              >
                <AudioChimeIcon size={15} color={isPlaying ? '#00AEEF' : 'var(--text-secondary)'} />
              </IconButton>
            </Tooltip>

            <Tooltip title={copied ? 'Copied to clipboard' : 'Copy name'}>
              <IconButton
                size="small"
                onClick={handleCopy}
                sx={{
                  p: 0.5,
                  borderRadius: '2px',
                  color: copied ? 'success.main' : 'text.secondary',
                  '&:hover': { color: 'text.primary', bgcolor: alpha(accentColor, 0.06) },
                }}
              >
                {copied ? <Check sx={{ fontSize: 15 }} /> : <Share sx={{ fontSize: 14 }} />}
              </IconButton>
            </Tooltip>

            <Tooltip title={isFavorite ? 'Remove from shortlist' : 'Add to shortlist'}>
              <IconButton
                size="small"
                onClick={handleHeartClick}
                sx={{
                  p: 0.5,
                  borderRadius: '2px',
                  bgcolor: isFavorite ? alpha('#E91E8E', 0.12) : 'transparent',
                  '&:hover': {
                    bgcolor: alpha('#E91E8E', 0.16),
                    transform: 'scale(1.08)',
                  },
                  transition: 'all 0.18s ease',
                }}
              >
                <FiligreeHeartIcon size={17} color="#E91E8E" filled={Boolean(isFavorite)} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>

        {/* Primary Name Display */}
        <Typography
          variant="h5"
          sx={{
            fontFamily: '"Philosopher", "Marcellus", Georgia, serif',
            fontWeight: 700,
            fontSize: { xs: '1.35rem', sm: '1.52rem' },
            lineHeight: 1.18,
            color: 'text.primary',
            letterSpacing: '-0.01em',
            wordBreak: 'break-word',
            mb: 1,
          }}
        >
          {name}
        </Typography>

        {/* Meaning in Cormorant Garamond Editorial Typography */}
        {meaning && (
          <Typography
            variant="body2"
            sx={{
              fontFamily: '"Cormorant Garamond", Georgia, serif',
              fontStyle: 'italic',
              fontSize: '0.98rem',
              color: 'text.secondary',
              mb: 2,
              lineHeight: 1.5,
              flexGrow: 1,
            }}
          >
            "{meaning}"
          </Typography>
        )}

        {/* Badges / Chips Row with Classy SVGs */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mt: 'auto', pt: 1.4, borderTop: `1px solid ${custom.borderSubtle}` }}>
          {gender && (
            <Chip
              size="small"
              icon={isGirl ? <PrincessTiaraIcon size={13} color={accentColor} /> : <CrownPrinceIcon size={13} color={accentColor} />}
              label={gender}
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 600,
                borderRadius: '2px',
                bgcolor: accentBg,
                color: accentColor,
                border: `1px solid ${alpha(accentColor, 0.2)}`,
                '& .MuiChip-icon': { ml: '4px', mr: '-2px' },
              }}
            />
          )}

          {origin && (
            <Chip
              size="small"
              icon={<VedicLotusIcon size={13} color={custom.coral} />}
              label={origin}
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 600,
                borderRadius: '2px',
                bgcolor: alpha(custom.coral, 0.06),
                color: custom.coral,
                border: `1px solid ${alpha(custom.coral, 0.2)}`,
                '& .MuiChip-icon': { ml: '4px', mr: '-2px' },
              }}
            />
          )}

          {zodiac && (
            <Chip
              size="small"
              icon={<AstrologyCompassIcon size={13} color={custom.gold} />}
              label={zodiac}
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 600,
                borderRadius: '2px',
                bgcolor: alpha(custom.gold, 0.08),
                color: isDark ? '#E5C158' : '#8F6E13',
                border: `1px solid ${alpha(custom.gold, 0.25)}`,
                '& .MuiChip-icon': { ml: '4px', mr: '-2px' },
              }}
            />
          )}

          {popularity && (
            <Chip
              size="small"
              icon={<ModernSparkleIcon size={13} color="#059669" />}
              label={popularity}
              sx={{
                height: 22,
                fontSize: '0.68rem',
                fontWeight: 600,
                borderRadius: '2px',
                bgcolor: alpha('#059669', 0.06),
                color: '#059669',
                border: `1px solid ${alpha('#059669', 0.2)}`,
                '& .MuiChip-icon': { ml: '4px', mr: '-2px' },
              }}
            />
          )}
        </Box>
      </Box>
    </motion.div>
  );
}
