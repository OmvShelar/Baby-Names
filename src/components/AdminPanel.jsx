import React, { useState, useMemo, useRef } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Button,
  TextField,
  IconButton,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Snackbar,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  alpha,
  useTheme as useMuiTheme,
  FormControlLabel,
  Checkbox,
  CircularProgress,
} from '@mui/material';
import {
  Add,
  Delete,
  Edit,
  Download,
  Upload,
  RestartAlt,
  LockOutlined,
  LockOpenOutlined,
  OpenInNew,
  Save,
  Search,
  Menu as MenuIcon,
  LightMode,
  DarkMode,
  ArrowBack,
  DashboardOutlined,
  SettingsOutlined,
  HomeOutlined,
  AutoAwesomeOutlined,
  CategoryOutlined,
  FavoriteBorder,
  MenuBookOutlined,
  ArticleOutlined,
  InfoOutlined,
  GavelOutlined,
  AutoFixHigh,
  Shuffle,
  CloudUpload,
  Image as ImageIcon,
  VpnKey,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSiteData } from '../contexts/SiteDataContext';
import { useTheme } from '../contexts/ThemeContext';
import {
  generateAiBlogWithMeta,
  generateAiImageForHeading,
  pickAutoImageForTopic,
  slugify,
} from '../utils/aiBlogGenerator';
import {
  unlockAdminApi,
  setAdminToken,
  clearAdminToken,
  getAdminToken,
  generateAiBlogApi,
  generateAiImageApi,
} from '../utils/apiClient';
import BrandLogo from './ui/BrandLogo';
import SEO from './SEO';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview & Backup', icon: <DashboardOutlined sx={{ fontSize: 17 }} /> },
  { id: 'branding', label: 'Brand, SEO & Security', icon: <SettingsOutlined sx={{ fontSize: 17 }} /> },
  { id: 'hero', label: 'Home Hero & Metrics', icon: <HomeOutlined sx={{ fontSize: 17 }} /> },
  { id: 'spotlight', label: 'Spotlight Names', icon: <AutoAwesomeOutlined sx={{ fontSize: 17 }} /> },
  { id: 'realms', label: 'Realms, Voices & FAQs', icon: <CategoryOutlined sx={{ fontSize: 17 }} /> },
  { id: 'showcase', label: 'Showcase & Twins', icon: <FavoriteBorder sx={{ fontSize: 17 }} /> },
  { id: 'names', label: 'Names Database', icon: <MenuBookOutlined sx={{ fontSize: 17 }} /> },
  { id: 'blogs', label: 'Blogs & Categories', icon: <ArticleOutlined sx={{ fontSize: 17 }} /> },
  { id: 'about', label: 'About Us Page', icon: <InfoOutlined sx={{ fontSize: 17 }} /> },
  { id: 'terms', label: 'Terms & Footer', icon: <GavelOutlined sx={{ fontSize: 17 }} /> },
];

const SIDEBAR_WIDTH = 264;

export default function AdminPanel() {
  const muiTheme = useMuiTheme();
  const { isDarkMode, toggleTheme } = useTheme();
  const custom = muiTheme.palette.custom;
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { siteData, updateSection, resetAllData, importAllData, backendStatus } = useSiteData();

  const [isUnlocked, setIsUnlocked] = useState(() => sessionStorage.getItem('pickbaby_admin_unlocked') === '1');
  const [passInput, setPassInput] = useState('');
  const [passError, setPassError] = useState('');
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState({ open: false, message: '', severity: 'success' });
  const fileInputRef = useRef(null);

  // Names DB state
  const categoryKeys = useMemo(() => Object.keys(siteData.namesDatabase || {}), [siteData.namesDatabase]);
  const [selectedNameCat, setSelectedNameCat] = useState(categoryKeys[0] || 'Indian');
  const [nameSearch, setNameSearch] = useState('');
  const [newCatName, setNewCatName] = useState('');
  const [nameDialog, setNameDialog] = useState({ open: false, index: -1, data: null });

  // Blog & Blog Category state
  const [blogDialog, setBlogDialog] = useState({ open: false, index: -1, data: null });
  const [newBlogCatLabel, setNewBlogCatLabel] = useState('');

  // AI Blog Generator state
  const [aiTopic, setAiTopic] = useState('');
  const [aiKeepExactHeading, setAiKeepExactHeading] = useState(true);
  const [aiCategory, setAiCategory] = useState('guides');
  const [aiTone, setAiTone] = useState('Editorial & Warm');
  const [aiKeywords, setAiKeywords] = useState('');
  const [aiImageMode, setAiImageMode] = useState('auto'); // 'ai' | 'auto' | 'custom'
  const [aiCustomImage, setAiCustomImage] = useState('');
  const [aiPreviewImage, setAiPreviewImage] = useState('');
  const [aiIncludeInlineImage, setAiIncludeInlineImage] = useState(false);
  const [aiImageSeed, setAiImageSeed] = useState(0);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiImageGenerating, setAiImageGenerating] = useState(false);
  const [aiDialogGenerating, setAiDialogGenerating] = useState(false);
  const [showAiKeysInline, setShowAiKeysInline] = useState(false);
  const aiImageInputRef = useRef(null);

  const notify = (message, severity = 'success') => {
    setToast({ open: true, message, severity });
  };

  const handleUnlock = async (e) => {
    e.preventDefault();
    if (backendStatus?.online) {
      try {
        const res = await unlockAdminApi(passInput);
        if (res?.token) {
          setAdminToken(res.token);
        }
        sessionStorage.setItem('pickbaby_admin_unlocked', '1');
        setIsUnlocked(true);
        setPassError('');
        setPassInput('');
        return;
      } catch (err) {
        setPassError(err.message || 'Invalid passcode. Default passcode is 2026.');
        return;
      }
    }

    const expected = siteData.admin?.passcode || '2026';
    if (passInput === expected) {
      sessionStorage.setItem('pickbaby_admin_unlocked', '1');
      setIsUnlocked(true);
      setPassError('');
      setPassInput('');
    } else {
      setPassError('Invalid passcode. Default passcode is 2026.');
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem('pickbaby_admin_unlocked');
    clearAdminToken();
    setIsUnlocked(false);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pickbaby-site-config-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Exported full website configuration JSON.');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        importAllData(parsed);
        notify('Imported website configuration successfully!');
      } catch (err) {
        notify('Invalid JSON file. Please check the file format.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const totalNamesCount = useMemo(() => {
    let count = 0;
    Object.values(siteData.namesDatabase || {}).forEach((arr) => {
      (arr || []).forEach((item) => {
        if (item.boy) count += 1;
        if (item.girl) count += 1;
      });
    });
    return count;
  }, [siteData.namesDatabase]);

  // Filtered names in selected category
  const currentCatNames = useMemo(() => {
    const list = siteData.namesDatabase?.[selectedNameCat] || [];
    const q = nameSearch.trim().toLowerCase();
    return list
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (!q) return true;
        return (
          (item.boy && item.boy.toLowerCase().includes(q)) ||
          (item.girl && item.girl.toLowerCase().includes(q)) ||
          (item.boy_meaning && item.boy_meaning.toLowerCase().includes(q)) ||
          (item.girl_meaning && item.girl_meaning.toLowerCase().includes(q)) ||
          (item.zodiac && item.zodiac.toLowerCase().includes(q))
        );
      });
  }, [siteData.namesDatabase, selectedNameCat, nameSearch]);

  const openNameModal = (index = -1, item = null) => {
    setNameDialog({
      open: true,
      index,
      data: item
        ? { ...item }
        : {
            boy: '',
            boy_meaning: '',
            boy_popularity: 'Trending',
            girl: '',
            girl_meaning: '',
            girl_popularity: 'Trending',
            zodiac: 'Aries',
          },
    });
  };

  const saveNameEntry = () => {
    const entry = nameDialog.data;
    if (!entry.boy?.trim() && !entry.girl?.trim()) {
      notify('Please enter at least a Boy name or a Girl name.', 'error');
      return;
    }
    updateSection('namesDatabase', (prev) => {
      const list = [...(prev[selectedNameCat] || [])];
      if (nameDialog.index >= 0) {
        list[nameDialog.index] = entry;
      } else {
        list.unshift(entry);
      }
      return { ...prev, [selectedNameCat]: list };
    });
    setNameDialog({ open: false, index: -1, data: null });
    notify(nameDialog.index >= 0 ? 'Name entry updated.' : 'New name entry added.');
  };

  const deleteNameEntry = (idx) => {
    updateSection('namesDatabase', (prev) => {
      const list = [...(prev[selectedNameCat] || [])];
      list.splice(idx, 1);
      return { ...prev, [selectedNameCat]: list };
    });
    notify('Name entry deleted.');
  };

  const openBlogModal = (index = -1, post = null) => {
    setBlogDialog({
      open: true,
      index,
      data: post
        ? { ...post, author: { ...(post.author || {}) }, tags: [...(post.tags || [])] }
        : {
            id: `post-${Date.now()}`,
            slug: `new-article-${Date.now()}`,
            title: '',
            excerpt: '',
            category: siteData.blogCategories?.[1]?.id || 'guides',
            readTime: '5 min read',
            publishedAt: 'December 2026',
            author: {
              name: 'PickBaby Editorial Desk',
              role: 'Naming Specialist',
              avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
            },
            featuredImage: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80',
            tags: ['Baby Names'],
            metaDescription: '',
            content: '<h2>Article Heading</h2><p>Write your editorial content here...</p>',
          },
    });
  };

  const saveBlogEntry = () => {
    const post = blogDialog.data;
    if (!post.title?.trim() || !post.slug?.trim()) {
      notify('Blog Title and Slug are required.', 'error');
      return;
    }
    updateSection('blogPosts', (prev) => {
      const list = [...(prev || [])];
      if (blogDialog.index >= 0) {
        list[blogDialog.index] = post;
      } else {
        list.unshift(post);
      }
      return list;
    });
    setBlogDialog({ open: false, index: -1, data: null });
    notify(blogDialog.index >= 0 ? 'Blog post updated.' : 'New blog post published.');
  };

  const deleteBlogEntry = (idx) => {
    updateSection('blogPosts', (prev) => prev.filter((_, i) => i !== idx));
    notify('Blog post deleted.');
  };

  const handleAiImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setAiCustomImage(ev.target.result);
      setAiImageMode('custom');
      notify('Custom blog cover image loaded.');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleGenerateCoverImageOnly = async () => {
    if (!aiTopic.trim()) {
      notify('Please enter a blog heading first.', 'error');
      return;
    }
    const openaiKey = siteData.admin?.openaiApiKey?.trim();
    const hasServerKey = Boolean(openaiKey || siteData.admin?.hasOpenaiKey);
    if (!hasServerKey) {
      notify('Add your OpenAI (GPT) API key in AI Keys to generate DALL-E 3 images.', 'error');
      setShowAiKeysInline(true);
      return;
    }
    setAiImageGenerating(true);
    try {
      let url = '';
      if (backendStatus?.online && getAdminToken()) {
        const res = await generateAiImageApi({
          heading: aiTopic,
          tone: aiTone,
          openaiApiKey: openaiKey || undefined,
        });
        url = res.imageUrl;
      } else {
        url = await generateAiImageForHeading({
          heading: aiTopic,
          tone: aiTone,
          openaiApiKey: openaiKey,
        });
      }
      setAiPreviewImage(url);
      setAiImageMode('ai');
      notify('AI cover image generated for your heading!');
    } catch (err) {
      notify(`AI image generation failed: ${err.message}`, 'error');
    } finally {
      setAiImageGenerating(false);
    }
  };

  const handleGenerateAiBlog = async (autoPublish = false) => {
    if (!aiTopic.trim()) {
      notify('Please enter a blog heading first.', 'error');
      return;
    }
    setAiGenerating(true);
    try {
      const effectiveImageMode =
        aiImageMode === 'ai' && aiPreviewImage ? 'custom' : aiImageMode;
      const effectiveCustomUrl =
        aiImageMode === 'custom'
          ? aiCustomImage
          : aiImageMode === 'ai' && aiPreviewImage
          ? aiPreviewImage
          : '';

      const payload = {
        topic: aiTopic,
        keepExactHeading: aiKeepExactHeading,
        category: aiCategory,
        tone: aiTone,
        keywords: aiKeywords,
        imageMode: effectiveImageMode,
        customImageUrl: effectiveCustomUrl,
        imageSeed: aiImageSeed,
        aiProvider: siteData.admin?.aiProvider || 'auto',
        openaiApiKey: siteData.admin?.openaiApiKey || '',
        openaiModel: siteData.admin?.openaiModel || 'gpt-4o-mini',
        geminiApiKey: siteData.admin?.geminiApiKey || '',
        includeInlineImage: aiIncludeInlineImage,
      };

      const { post, meta } =
        backendStatus?.online && getAdminToken()
          ? await generateAiBlogApi(payload)
          : await generateAiBlogWithMeta(payload);

      if (meta.imageProviderUsed === 'OpenAI DALL-E 3') {
        setAiPreviewImage(post.featuredImage);
      }

      if (autoPublish) {
        updateSection('blogPosts', (prev) => [post, ...(prev || [])]);
        setAiTopic('');
        setAiKeywords('');
        setAiPreviewImage('');
        notify(
          meta.warnings.length
            ? `Published "${post.title}" (${meta.warnings[0]})`
            : `Published "${post.title}" via ${meta.textProviderUsed}!`,
          meta.warnings.length ? 'warning' : 'success'
        );
      } else {
        setBlogDialog({ open: true, index: -1, data: post });
        notify(
          meta.warnings.length
            ? `Draft ready (${meta.warnings[0]})`
            : `Draft ready via ${meta.textProviderUsed}! Review and click Save Post.`,
          meta.warnings.length ? 'warning' : 'success'
        );
      }
    } catch (err) {
      notify(`Failed to generate blog post: ${err.message}`, 'error');
    } finally {
      setAiGenerating(false);
    }
  };

  const handleRegenerateDialogFromHeading = async (mode = 'both') => {
    const current = blogDialog.data;
    if (!current?.title?.trim()) {
      notify('Please enter a blog heading/title first.', 'error');
      return;
    }
    const openaiKey = siteData.admin?.openaiApiKey?.trim() || '';
    const hasOpenai = Boolean(openaiKey || siteData.admin?.hasOpenaiKey);
    const useBackend = Boolean(backendStatus?.online && getAdminToken());
    setAiDialogGenerating(true);
    try {
      if (mode === 'image') {
        let newImg = '';
        if (hasOpenai) {
          if (useBackend) {
            const res = await generateAiImageApi({
              heading: current.title,
              tone: aiTone,
              openaiApiKey: openaiKey || undefined,
            });
            newImg = res.imageUrl;
          } else {
            newImg = await generateAiImageForHeading({
              heading: current.title,
              tone: aiTone,
              openaiApiKey: openaiKey,
            });
          }
        } else {
          newImg = pickAutoImageForTopic(current.title, current.category || 'guides', Date.now());
        }
        setBlogDialog((d) => ({
          ...d,
          data: { ...d.data, featuredImage: newImg },
        }));
        notify(
          hasOpenai
            ? 'New AI cover image generated for updated heading!'
            : 'Updated cover image from curated topic pool (add OpenAI key for DALL-E 3).'
        );
      } else {
        const payload = {
          topic: current.title,
          keepExactHeading: true,
          category: current.category || 'guides',
          tone: aiTone,
          keywords: (current.tags || []).join(', '),
          imageMode: mode === 'both' ? (hasOpenai ? 'ai' : 'auto') : 'custom',
          customImageUrl: mode === 'content' ? current.featuredImage : '',
          imageSeed: Date.now(),
          aiProvider: siteData.admin?.aiProvider || 'auto',
          openaiApiKey: openaiKey,
          openaiModel: siteData.admin?.openaiModel || 'gpt-4o-mini',
          geminiApiKey: siteData.admin?.geminiApiKey || '',
        };
        const { post, meta } = useBackend
          ? await generateAiBlogApi(payload)
          : await generateAiBlogWithMeta(payload);
        setBlogDialog((d) => ({
          ...d,
          data: {
            ...d.data,
            ...post,
            id: d.data.id || post.id,
            slug: slugify(current.title),
            publishedAt: d.data.publishedAt || post.publishedAt,
            featuredImage: mode === 'content' ? d.data.featuredImage : post.featuredImage,
          },
        }));
        notify(
          meta.warnings.length
            ? `Regenerated (${meta.warnings[0]})`
            : `Regenerated ${mode === 'both' ? 'blog & image' : 'blog content'} via ${meta.textProviderUsed}!`,
          meta.warnings.length ? 'warning' : 'success'
        );
      }
    } catch (err) {
      notify(`Regeneration failed: ${err.message}`, 'error');
    } finally {
      setAiDialogGenerating(false);
    }
  };

  if (!isUnlocked) {
    return (
      <Box
        className="atelier-grid-bg"
        sx={{
          minHeight: '100vh',
          bgcolor: 'background.default',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          px: 2,
          py: 6,
          position: 'relative',
        }}
      >
        <SEO title="Admin Login | PickBaby Name Atelier" noIndex />

        <Box sx={{ position: 'absolute', top: 20, right: 20, display: 'flex', gap: 1 }}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<ArrowBack sx={{ fontSize: 15 }} />}
            onClick={() => navigate('/')}
            sx={{ borderRadius: '2px' }}
          >
            Public Site
          </Button>
          <IconButton
            onClick={toggleTheme}
            sx={{ borderRadius: '2px', border: `1px solid ${custom.borderLight}`, bgcolor: custom.cardWhite }}
          >
            {isDarkMode ? <LightMode sx={{ fontSize: 18 }} /> : <DarkMode sx={{ fontSize: 18 }} />}
          </IconButton>
        </Box>

        <Paper
          elevation={0}
          className="luxury-corner-tick luxury-gold-aura"
          component="form"
          onSubmit={handleUnlock}
          sx={{
            width: '100%',
            maxWidth: 440,
            p: { xs: 3, sm: 4.5 },
            borderRadius: '2px',
            bgcolor: custom.cardWhite,
            border: `1px solid ${custom.borderLight}`,
            borderTop: '3px solid #008CA8',
          }}
        >
          <Box sx={{ mb: 2.5 }}>
            <BrandLogo size="navbar" showSubtitle={false} />
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 2 }}>
            <Box sx={{ p: 1, borderRadius: '2px', bgcolor: alpha('#008CA8', 0.1), color: '#008CA8', display: 'flex' }}>
              <LockOutlined />
            </Box>
            <Box>
              <Typography variant="overline" sx={{ color: '#008CA8', fontWeight: 800, letterSpacing: '0.14em', display: 'block', lineHeight: 1.2 }}>
                STANDALONE ATELIER CMS
              </Typography>
              <Typography variant="h5" sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700 }}>
                Admin Control Center
              </Typography>
            </Box>
          </Box>

          <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.6 }}>
            Enter your admin passcode to manage every name, blog article, spotlight, SEO tag, About Us, Terms &amp; Footer field live. (Default passcode: <strong>2026</strong>)
          </Typography>

          {passError && (
            <Alert severity="error" sx={{ mb: 2, borderRadius: '2px' }}>
              {passError}
            </Alert>
          )}

          <TextField
            fullWidth
            type="password"
            label="Admin Passcode"
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            autoFocus
            sx={{ mb: 2.5 }}
          />

          <Button type="submit" fullWidth variant="contained" sx={{ py: 1.3, borderRadius: '2px' }}>
            Unlock Admin Panel
          </Button>
        </Paper>
      </Box>
    );
  }

  const activeTabMeta = ADMIN_TABS.find((t) => t.id === activeTab) || ADMIN_TABS[0];

  const sidebarContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: custom.cardWhite }}>
      <Box sx={{ p: 2.5, borderBottom: `1px solid ${custom.borderLight}` }}>
        <BrandLogo size="small" showSubtitle={false} onClick={() => navigate('/')} />
        <Typography variant="caption" sx={{ display: 'block', mt: 0.8, color: '#008CA8', fontWeight: 800, letterSpacing: '0.14em' }}>
          ADMINISTRATION PORTAL
        </Typography>
      </Box>

      <List sx={{ px: 1.5, py: 2, flexGrow: 1, overflowY: 'auto' }}>
        {ADMIN_TABS.map((t) => {
          const selected = activeTab === t.id;
          return (
            <ListItemButton
              key={t.id}
              selected={selected}
              onClick={() => {
                setActiveTab(t.id);
                setMobileNavOpen(false);
              }}
              sx={{
                mb: 0.6,
                borderRadius: '2px',
                py: 1,
                px: 1.5,
                borderLeft: selected ? '3px solid #008CA8' : '3px solid transparent',
                bgcolor: selected ? alpha('#008CA8', 0.09) : 'transparent',
                color: selected ? '#008CA8' : 'text.secondary',
                '&:hover': { bgcolor: alpha('#008CA8', 0.06), color: '#008CA8' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>{t.icon}</ListItemIcon>
              <ListItemText
                primary={t.label}
                primaryTypographyProps={{
                  fontSize: '0.84rem',
                  fontWeight: selected ? 700 : 500,
                }}
              />
            </ListItemButton>
          );
        })}
      </List>

      <Box sx={{ p: 2, borderTop: `1px solid ${custom.borderLight}`, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Chip
          size="small"
          label={
            backendStatus?.dbConnected
              ? 'MongoDB Atlas Connected'
              : backendStatus?.online
              ? 'Server Online (Local Fallback)'
              : 'Offline (Browser Storage)'
          }
          sx={{
            borderRadius: '2px',
            fontWeight: 700,
            fontSize: '0.7rem',
            bgcolor: backendStatus?.dbConnected
              ? alpha('#16A34A', 0.12)
              : backendStatus?.online
              ? alpha('#D97706', 0.12)
              : alpha('#64748B', 0.12),
            color: backendStatus?.dbConnected
              ? '#15803D'
              : backendStatus?.online
              ? '#B45309'
              : 'text.secondary',
          }}
        />
        <Button
          fullWidth
          size="small"
          variant="outlined"
          startIcon={<OpenInNew sx={{ fontSize: 15 }} />}
          onClick={() => window.open('/', '_blank', 'noopener,noreferrer')}
          sx={{ borderRadius: '2px', justifyContent: 'flex-start' }}
        >
          Open Live Website
        </Button>
        <Button
          fullWidth
          size="small"
          variant="outlined"
          color="secondary"
          startIcon={<LockOpenOutlined sx={{ fontSize: 15 }} />}
          onClick={handleLock}
          sx={{ borderRadius: '2px', justifyContent: 'flex-start', borderColor: '#E91E8E', color: '#E91E8E' }}
        >
          Lock Admin Session
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <SEO title="Admin Control Center | PickBaby Name Atelier" noIndex />

      {/* Desktop Fixed Sidebar */}
      {!isMobile && (
        <Box
          component="aside"
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            borderRight: `1px solid ${custom.borderLight}`,
            position: 'sticky',
            top: 0,
            height: '100vh',
          }}
        >
          {sidebarContent}
        </Box>
      )}

      {/* Mobile Navigation Drawer */}
      <Drawer
        anchor="left"
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        PaperProps={{ sx: { width: SIDEBAR_WIDTH, borderRight: `1px solid ${custom.borderLight}` } }}
      >
        {sidebarContent}
      </Drawer>

      {/* Main Standalone Workspace */}
      <Box sx={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        {/* Slim Admin Top Bar */}
        <Box
          sx={{
            height: 64,
            px: { xs: 2, sm: 3.5 },
            bgcolor: custom.cardWhite,
            borderBottom: `1px solid ${custom.borderLight}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 100,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
            {isMobile && (
              <IconButton
                onClick={() => setMobileNavOpen(true)}
                sx={{ borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}
              >
                <MenuIcon sx={{ fontSize: 20 }} />
              </IconButton>
            )}
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="caption" sx={{ color: '#008CA8', fontWeight: 800, letterSpacing: '0.12em', display: { xs: 'none', sm: 'block' } }}>
                PICKBABY ATELIER CMS
              </Typography>
              <Typography variant="h6" noWrap sx={{ fontFamily: '"Philosopher", Georgia, serif', fontWeight: 700, fontSize: { xs: '1.05rem', sm: '1.22rem' } }}>
                {activeTabMeta.label}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<Download sx={{ fontSize: 15 }} />}
              onClick={handleExportJson}
              sx={{ borderRadius: '2px', display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Export JSON
            </Button>
            <IconButton
              onClick={toggleTheme}
              aria-label="Toggle theme"
              sx={{ borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}
            >
              {isDarkMode ? <LightMode sx={{ fontSize: 18 }} /> : <DarkMode sx={{ fontSize: 18 }} />}
            </IconButton>
          </Box>
        </Box>

        {/* Active Section Content */}
        <Container maxWidth="xl" sx={{ py: { xs: 2.5, sm: 3.5 }, flexGrow: 1 }}>

        {/* 1. OVERVIEW & BACKUP */}
        {activeTab === 'overview' && (
          <Box>
            <Alert severity="info" sx={{ mb: 3, borderRadius: '2px' }}>
              Every change you make here is saved automatically to your browser and updates the live website immediately. Use <strong>Export JSON</strong> to download a full backup or share config across devices.
            </Alert>

            <Grid container spacing={2.5} sx={{ mb: 4 }}>
              {[
                { label: 'Total Baby Names', value: totalNamesCount, color: '#008CA8' },
                { label: 'Name Categories', value: categoryKeys.length, color: '#0D9488' },
                { label: 'Published Blogs', value: siteData.blogPosts?.length || 0, color: '#E91E8E' },
                { label: 'Spotlight Entries', value: siteData.home?.spotlightNames?.length || 0, color: '#D97706' },
              ].map((stat) => (
                <Grid item xs={6} md={3} key={stat.label}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 3,
                      borderRadius: '2px',
                      bgcolor: custom.cardWhite,
                      border: `1px solid ${custom.borderLight}`,
                      borderTop: `3px solid ${stat.color}`,
                    }}
                  >
                    <Typography sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, fontSize: '2rem', color: stat.color }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            <Paper elevation={0} sx={{ p: 3.5, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 1.5 }}>
                Backup, Restore &amp; Factory Reset
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                Export the complete website state (names, blogs, hero, about, terms, footer, SEO) as JSON, import a previous backup, or reset to factory defaults.
              </Typography>

              <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <Button variant="contained" startIcon={<Download />} onClick={handleExportJson}>
                  Export Full Config (.json)
                </Button>
                <Button variant="outlined" startIcon={<Upload />} onClick={() => fileInputRef.current?.click()}>
                  Import Config (.json)
                </Button>
                <input ref={fileInputRef} type="file" accept=".json" hidden onChange={handleImportJson} />
                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<RestartAlt />}
                  onClick={() => {
                    if (window.confirm('Reset ALL website content, names, and blogs back to factory defaults?')) {
                      resetAllData();
                      notify('All site data reset to factory defaults.');
                    }
                  }}
                >
                  Reset to Defaults
                </Button>
              </Box>
            </Paper>
          </Box>
        )}

        {/* 2. BRANDING, SEO & SECURITY */}
        {activeTab === 'branding' && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2.5 }}>
                  Brand Lockup &amp; WhatsApp Concierge
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      label="Brand Part 1 (Cyan)"
                      value={siteData.branding.brandPart1}
                      onChange={(e) => updateSection('branding', (p) => ({ ...p, brandPart1: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      label="Brand Part 2 (Magenta)"
                      value={siteData.branding.brandPart2}
                      onChange={(e) => updateSection('branding', (p) => ({ ...p, brandPart2: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={4}>
                    <TextField
                      fullWidth
                      label="Brand Part 3 (Cyan)"
                      value={siteData.branding.brandPart3}
                      onChange={(e) => updateSection('branding', (p) => ({ ...p, brandPart3: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="WhatsApp Number (with country code)"
                      value={siteData.branding.whatsappNumber}
                      onChange={(e) => updateSection('branding', (p) => ({ ...p, whatsappNumber: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={2}
                      label="WhatsApp Prefilled Message"
                      value={siteData.branding.whatsappMessage}
                      onChange={(e) => updateSection('branding', (p) => ({ ...p, whatsappMessage: e.target.value }))}
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 1.5 }}>
                  Admin Security &amp; AI Keys (GPT / Gemini)
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Admin Panel Passcode"
                    value={siteData.admin?.passcode || ''}
                    onChange={(e) => updateSection('admin', (p) => ({ ...p, passcode: e.target.value }))}
                    helperText="Used to unlock /admin"
                  />
                  <FormControl fullWidth size="small">
                    <InputLabel>Preferred AI Provider</InputLabel>
                    <Select
                      label="Preferred AI Provider"
                      value={siteData.admin?.aiProvider || 'auto'}
                      onChange={(e) => updateSection('admin', (p) => ({ ...p, aiProvider: e.target.value }))}
                    >
                      <MenuItem value="auto">Auto (Uses OpenAI if set, else Gemini, else Built-in)</MenuItem>
                      <MenuItem value="openai">OpenAI (GPT + DALL-E 3 Images)</MenuItem>
                      <MenuItem value="gemini">Google Gemini</MenuItem>
                      <MenuItem value="local">Built-in Editorial AI (Offline)</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    fullWidth
                    type="password"
                    label="OpenAI API Key (GPT + DALL-E 3 Image Generation)"
                    placeholder="sk-..."
                    value={siteData.admin?.openaiApiKey || ''}
                    onChange={(e) => updateSection('admin', (p) => ({ ...p, openaiApiKey: e.target.value }))}
                    helperText="Powers GPT blog writing AND bespoke DALL-E 3 cover/inline images from your heading."
                  />
                  <FormControl fullWidth size="small">
                    <InputLabel>OpenAI Text Model</InputLabel>
                    <Select
                      label="OpenAI Text Model"
                      value={siteData.admin?.openaiModel || 'gpt-4o-mini'}
                      onChange={(e) => updateSection('admin', (p) => ({ ...p, openaiModel: e.target.value }))}
                    >
                      <MenuItem value="gpt-4o-mini">gpt-4o-mini (Fast &amp; Cost-Effective)</MenuItem>
                      <MenuItem value="gpt-4o">gpt-4o (Highest Editorial Quality)</MenuItem>
                    </Select>
                  </FormControl>
                  <TextField
                    fullWidth
                    type="password"
                    label="Optional Google Gemini API Key"
                    value={siteData.admin?.geminiApiKey || ''}
                    onChange={(e) => updateSection('admin', (p) => ({ ...p, geminiApiKey: e.target.value }))}
                    helperText="Optional alternative LLM for blog text generation."
                  />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2.5 }}>
                  Global SEO &amp; Open Graph Defaults
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Default Page Title"
                    value={siteData.seo.defaultTitle}
                    onChange={(e) => updateSection('seo', (p) => ({ ...p, defaultTitle: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Default Meta Description"
                    value={siteData.seo.defaultDescription}
                    onChange={(e) => updateSection('seo', (p) => ({ ...p, defaultDescription: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Default Meta Keywords"
                    value={siteData.seo.defaultKeywords}
                    onChange={(e) => updateSection('seo', (p) => ({ ...p, defaultKeywords: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Canonical Site URL"
                    value={siteData.seo.siteUrl}
                    onChange={(e) => updateSection('seo', (p) => ({ ...p, siteUrl: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Default OG Share Image URL"
                    value={siteData.seo.defaultImage}
                    onChange={(e) => updateSection('seo', (p) => ({ ...p, defaultImage: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Google AdSense Publisher ID (Optional)"
                    placeholder="ca-pub-xxxxxxxxxxxxxxxx"
                    value={siteData.seo.adsenseClientId || ''}
                    onChange={(e) => updateSection('seo', (p) => ({ ...p, adsenseClientId: e.target.value }))}
                    helperText="Paste your ca-pub-... ID once approved by Google AdSense to auto-enable AdSense verification & ads across public pages."
                  />
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* 3. HOME HERO & METRICS */}
        {activeTab === 'hero' && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={7}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2.5 }}>
                  Hero Copy &amp; Search Console
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Eyebrow Badge Text"
                    value={siteData.home.eyebrow}
                    onChange={(e) => updateSection('home', (p) => ({ ...p, eyebrow: e.target.value }))}
                  />
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Headline Prefix"
                        value={siteData.home.headlinePrefix}
                        onChange={(e) => updateSection('home', (p) => ({ ...p, headlinePrefix: e.target.value }))}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Headline Highlight (Gradient)"
                        value={siteData.home.headlineHighlight}
                        onChange={(e) => updateSection('home', (p) => ({ ...p, headlineHighlight: e.target.value }))}
                      />
                    </Grid>
                  </Grid>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Hero Subtitle"
                    value={siteData.home.subtitle}
                    onChange={(e) => updateSection('home', (p) => ({ ...p, subtitle: e.target.value }))}
                  />
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={8}>
                      <TextField
                        fullWidth
                        label="Search Input Placeholder"
                        value={siteData.home.searchPlaceholder}
                        onChange={(e) => updateSection('home', (p) => ({ ...p, searchPlaceholder: e.target.value }))}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        label="Search Button Label"
                        value={siteData.home.searchButtonLabel}
                        onChange={(e) => updateSection('home', (p) => ({ ...p, searchButtonLabel: e.target.value }))}
                      />
                    </Grid>
                  </Grid>
                  <TextField
                    fullWidth
                    label="Trending Quick Tags (comma separated)"
                    value={(siteData.home.trendingTags || []).join(', ')}
                    onChange={(e) =>
                      updateSection('home', (p) => ({
                        ...p,
                        trendingTags: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      }))
                    }
                  />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={5}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2.5 }}>
                  Hero 3-Cell Metric Strip
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {(siteData.home.metrics || []).map((m, idx) => (
                    <Paper key={idx} elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}`, borderLeft: `3px solid ${m.color}` }}>
                      <Grid container spacing={1.5}>
                        <Grid item xs={4}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Value"
                            value={m.val}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const metrics = [...p.metrics];
                                metrics[idx] = { ...metrics[idx], val: e.target.value };
                                return { ...p, metrics };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={5}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Label"
                            value={m.lbl}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const metrics = [...p.metrics];
                                metrics[idx] = { ...metrics[idx], lbl: e.target.value };
                                return { ...p, metrics };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={3}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Color"
                            value={m.color}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const metrics = [...p.metrics];
                                metrics[idx] = { ...metrics[idx], color: e.target.value };
                                return { ...p, metrics };
                              })
                            }
                          />
                        </Grid>
                      </Grid>
                    </Paper>
                  ))}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* 4. SPOTLIGHT NAMES */}
        {activeTab === 'spotlight' && (
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
              <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                Hero Live Spotlight Names ({siteData.home.spotlightNames?.length || 0})
              </Typography>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() => {
                  updateSection('home', (p) => ({
                    ...p,
                    spotlightNames: [
                      ...(p.spotlightNames || []),
                      {
                        name: 'NewName',
                        phonetic: 'New - name',
                        gender: 'Boy',
                        meaning: 'Meaning of the name',
                        origin: 'Sanskrit',
                        nakshatra: 'Rohini',
                        zodiac: 'Aries',
                        luckyNumber: 1,
                        virtue: 'Grace',
                      },
                    ],
                  }));
                  notify('Added new spotlight entry.');
                }}
              >
                Add Spotlight Name
              </Button>
            </Box>

            <Grid container spacing={2.5}>
              {(siteData.home.spotlightNames || []).map((sp, idx) => (
                <Grid item xs={12} md={6} key={idx}>
                  <Paper elevation={0} sx={{ p: 2.5, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}`, borderTop: `3px solid ${sp.gender === 'Girl' ? '#E91E8E' : '#008CA8'}` }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Philosopher", serif' }}>
                        #{idx + 1} • {sp.name}
                      </Typography>
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => {
                          updateSection('home', (p) => ({
                            ...p,
                            spotlightNames: p.spotlightNames.filter((_, i) => i !== idx),
                          }));
                          notify('Removed spotlight entry.');
                        }}
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>

                    <Grid container spacing={1.5}>
                      <Grid item xs={6} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Name"
                          value={sp.name}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], name: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={6} sm={4}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Phonetic"
                          value={sp.phonetic}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], phonetic: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Gender</InputLabel>
                          <Select
                            label="Gender"
                            value={sp.gender}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const arr = [...p.spotlightNames];
                                arr[idx] = { ...arr[idx], gender: e.target.value };
                                return { ...p, spotlightNames: arr };
                              })
                            }
                          >
                            <MenuItem value="Boy">Boy</MenuItem>
                            <MenuItem value="Girl">Girl</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Meaning"
                          value={sp.meaning}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], meaning: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Origin"
                          value={sp.origin}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], origin: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Nakshatra"
                          value={sp.nakshatra}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], nakshatra: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Zodiac"
                          value={sp.zodiac}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], zodiac: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={6} sm={3}>
                        <TextField
                          fullWidth
                          size="small"
                          type="number"
                          label="Lucky #"
                          value={sp.luckyNumber}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], luckyNumber: Number(e.target.value) };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                      <Grid item xs={12}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Virtue"
                          value={sp.virtue}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.spotlightNames];
                              arr[idx] = { ...arr[idx], virtue: e.target.value };
                              return { ...p, spotlightNames: arr };
                            })
                          }
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* 5. REALMS, VOICES & FAQS */}
        {activeTab === 'realms' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {/* Featured & Secondary Realms */}
            <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2 }}>
                Naming Realms (Home Bento Cards)
              </Typography>
              <Grid container spacing={2}>
                {(siteData.home.featuredRealms || []).map((r, idx) => (
                  <Grid item xs={12} md={6} key={`f-${idx}`}>
                    <Paper elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}`, borderLeft: `3px solid ${r.color}` }}>
                      <Grid container spacing={1.5}>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Realm Name"
                            value={r.name}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const arr = [...p.featuredRealms];
                                arr[idx] = { ...arr[idx], name: e.target.value };
                                return { ...p, featuredRealms: arr };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Count Badge"
                            value={r.count}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const arr = [...p.featuredRealms];
                                arr[idx] = { ...arr[idx], count: e.target.value };
                                return { ...p, featuredRealms: arr };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            size="small"
                            multiline
                            rows={2}
                            label="Description"
                            value={r.desc}
                            onChange={(e) =>
                              updateSection('home', (p) => {
                                const arr = [...p.featuredRealms];
                                arr[idx] = { ...arr[idx], desc: e.target.value };
                                return { ...p, featuredRealms: arr };
                              })
                            }
                          />
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                ))}
                {(siteData.home.secondaryRealms || []).map((r, idx) => (
                  <Grid item xs={12} sm={6} md={3} key={`s-${idx}`}>
                    <Paper elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}`, borderTop: `3px solid ${r.color}` }}>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
                        <TextField
                          fullWidth
                          size="small"
                          label="Name"
                          value={r.name}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.secondaryRealms];
                              arr[idx] = { ...arr[idx], name: e.target.value };
                              return { ...p, secondaryRealms: arr };
                            })
                          }
                        />
                        <TextField
                          fullWidth
                          size="small"
                          label="Count"
                          value={r.count}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.secondaryRealms];
                              arr[idx] = { ...arr[idx], count: e.target.value };
                              return { ...p, secondaryRealms: arr };
                            })
                          }
                        />
                        <TextField
                          fullWidth
                          size="small"
                          label="Description"
                          value={r.desc}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.secondaryRealms];
                              arr[idx] = { ...arr[idx], desc: e.target.value };
                              return { ...p, secondaryRealms: arr };
                            })
                          }
                        />
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Testimonials */}
            <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                  Parent Voices / Testimonials
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() => {
                    updateSection('home', (p) => ({
                      ...p,
                      testimonials: [...(p.testimonials || []), { quote: 'Wonderful experience!', parent: 'New Parent', meta: 'City • Chose Name', accent: '#008CA8' }],
                    }));
                  }}
                >
                  Add Testimonial
                </Button>
              </Box>
              <Grid container spacing={2}>
                {(siteData.home.testimonials || []).map((t, idx) => (
                  <Grid item xs={12} md={4} key={idx}>
                    <Paper elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}`, borderTop: `3px solid ${t.accent}` }}>
                      <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 1 }}>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() =>
                            updateSection('home', (p) => ({
                              ...p,
                              testimonials: p.testimonials.filter((_, i) => i !== idx),
                            }))
                          }
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <TextField
                          fullWidth
                          size="small"
                          multiline
                          rows={3}
                          label="Quote"
                          value={t.quote}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.testimonials];
                              arr[idx] = { ...arr[idx], quote: e.target.value };
                              return { ...p, testimonials: arr };
                            })
                          }
                        />
                        <TextField
                          fullWidth
                          size="small"
                          label="Parent Name"
                          value={t.parent}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.testimonials];
                              arr[idx] = { ...arr[idx], parent: e.target.value };
                              return { ...p, testimonials: arr };
                            })
                          }
                        />
                        <TextField
                          fullWidth
                          size="small"
                          label="Location & Name Chosen"
                          value={t.meta}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.testimonials];
                              arr[idx] = { ...arr[idx], meta: e.target.value };
                              return { ...p, testimonials: arr };
                            })
                          }
                        />
                      </Box>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* FAQs */}
            <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                  Frequently Asked Questions
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() => {
                    updateSection('home', (p) => ({
                      ...p,
                      faqs: [...(p.faqs || []), { q: 'New Question?', a: 'Detailed answer here.' }],
                    }));
                  }}
                >
                  Add FAQ
                </Button>
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {(siteData.home.faqs || []).map((faq, idx) => (
                  <Paper key={idx} elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                    <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                      <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                        <TextField
                          fullWidth
                          size="small"
                          label={`Question #${idx + 1}`}
                          value={faq.q}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.faqs];
                              arr[idx] = { ...arr[idx], q: e.target.value };
                              return { ...p, faqs: arr };
                            })
                          }
                        />
                        <TextField
                          fullWidth
                          size="small"
                          multiline
                          rows={2}
                          label="Answer"
                          value={faq.a}
                          onChange={(e) =>
                            updateSection('home', (p) => {
                              const arr = [...p.faqs];
                              arr[idx] = { ...arr[idx], a: e.target.value };
                              return { ...p, faqs: arr };
                            })
                          }
                        />
                      </Box>
                      <IconButton
                        color="error"
                        onClick={() =>
                          updateSection('home', (p) => ({
                            ...p,
                            faqs: p.faqs.filter((_, i) => i !== idx),
                          }))
                        }
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  </Paper>
                ))}
              </Box>
            </Paper>
          </Box>
        )}

        {/* 6. SHOWCASE & TWINS */}
        {activeTab === 'showcase' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 1.5 }}>
                Showcase Section Header
              </Typography>
              <TextField
                fullWidth
                size="small"
                label="Showcase Eyebrow Tag"
                value={siteData.showcase.eyebrow || ''}
                onChange={(e) => updateSection('showcase', (p) => ({ ...p, eyebrow: e.target.value }))}
              />
            </Paper>

            <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                  Twin Pairs Showcase
                </Typography>
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() =>
                    updateSection('showcase', (p) => ({
                      ...p,
                      twinPairs: [...(p.twinPairs || []), { boy: 'Reyansh', boyMeaning: 'Ray of light', girl: 'Riya', girlMeaning: 'Graceful', bond: 'Light & Grace' }],
                    }))
                  }
                >
                  Add Twin Pair
                </Button>
              </Box>
              <Grid container spacing={2}>
                {(siteData.showcase.twinPairs || []).map((tp, idx) => (
                  <Grid item xs={12} md={6} key={idx}>
                    <Paper elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#0D9488' }}>
                          PAIR #{idx + 1}
                        </Typography>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() =>
                            updateSection('showcase', (p) => ({
                              ...p,
                              twinPairs: p.twinPairs.filter((_, i) => i !== idx),
                            }))
                          }
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                      <Grid container spacing={1.2}>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Boy Name"
                            value={tp.boy}
                            onChange={(e) =>
                              updateSection('showcase', (p) => {
                                const arr = [...p.twinPairs];
                                arr[idx] = { ...arr[idx], boy: e.target.value };
                                return { ...p, twinPairs: arr };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Girl Name"
                            value={tp.girl}
                            onChange={(e) =>
                              updateSection('showcase', (p) => {
                                const arr = [...p.twinPairs];
                                arr[idx] = { ...arr[idx], girl: e.target.value };
                                return { ...p, twinPairs: arr };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Boy Meaning"
                            value={tp.boyMeaning}
                            onChange={(e) =>
                              updateSection('showcase', (p) => {
                                const arr = [...p.twinPairs];
                                arr[idx] = { ...arr[idx], boyMeaning: e.target.value };
                                return { ...p, twinPairs: arr };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={6}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Girl Meaning"
                            value={tp.girlMeaning}
                            onChange={(e) =>
                              updateSection('showcase', (p) => {
                                const arr = [...p.twinPairs];
                                arr[idx] = { ...arr[idx], girlMeaning: e.target.value };
                                return { ...p, twinPairs: arr };
                              })
                            }
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            size="small"
                            label="Bond Theme"
                            value={tp.bond}
                            onChange={(e) =>
                              updateSection('showcase', (p) => {
                                const arr = [...p.twinPairs];
                                arr[idx] = { ...arr[idx], bond: e.target.value };
                                return { ...p, twinPairs: arr };
                              })
                            }
                          />
                        </Grid>
                      </Grid>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            {/* Boy & Girl Sample Sliders */}
            <Grid container spacing={3}>
              {[
                { key: 'boySamples', title: 'Boy Showcase Samples', accent: '#008CA8' },
                { key: 'girlSamples', title: 'Girl Showcase Samples', accent: '#E91E8E' },
              ].map((group) => (
                <Grid item xs={12} md={6} key={group.key}>
                  <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}`, borderTop: `3px solid ${group.accent}` }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                        {group.title}
                      </Typography>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={() =>
                          updateSection('showcase', (p) => ({
                            ...p,
                            [group.key]: [
                              ...(p[group.key] || []),
                              { name: 'Sample', meaning: 'Meaning', origin: 'Sanskrit', zodiac: 'Leo', luckyNumber: 1, popularRank: '#6 Trending' },
                            ],
                          }))
                        }
                      >
                        Add
                      </Button>
                    </Box>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      {(siteData.showcase[group.key] || []).map((s, idx) => (
                        <Paper key={idx} elevation={0} sx={{ p: 1.5, borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                          <Grid container spacing={1} alignItems="center">
                            <Grid item xs={4}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Name"
                                value={s.name}
                                onChange={(e) =>
                                  updateSection('showcase', (p) => {
                                    const arr = [...p[group.key]];
                                    arr[idx] = { ...arr[idx], name: e.target.value };
                                    return { ...p, [group.key]: arr };
                                  })
                                }
                              />
                            </Grid>
                            <Grid item xs={4}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Origin"
                                value={s.origin}
                                onChange={(e) =>
                                  updateSection('showcase', (p) => {
                                    const arr = [...p[group.key]];
                                    arr[idx] = { ...arr[idx], origin: e.target.value };
                                    return { ...p, [group.key]: arr };
                                  })
                                }
                              />
                            </Grid>
                            <Grid item xs={3}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Rank"
                                value={s.popularRank}
                                onChange={(e) =>
                                  updateSection('showcase', (p) => {
                                    const arr = [...p[group.key]];
                                    arr[idx] = { ...arr[idx], popularRank: e.target.value };
                                    return { ...p, [group.key]: arr };
                                  })
                                }
                              />
                            </Grid>
                            <Grid item xs={1}>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() =>
                                  updateSection('showcase', (p) => ({
                                    ...p,
                                    [group.key]: p[group.key].filter((_, i) => i !== idx),
                                  }))
                                }
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </Grid>
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Meaning"
                                value={s.meaning}
                                onChange={(e) =>
                                  updateSection('showcase', (p) => {
                                    const arr = [...p[group.key]];
                                    arr[idx] = { ...arr[idx], meaning: e.target.value };
                                    return { ...p, [group.key]: arr };
                                  })
                                }
                              />
                            </Grid>
                          </Grid>
                        </Paper>
                      ))}
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* 7. NAMES DATABASE */}
        {activeTab === 'names' && (
          <Box>
            <Paper elevation={0} sx={{ p: 2.5, mb: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={4} md={3}>
                  <FormControl fullWidth size="small">
                    <InputLabel>Category</InputLabel>
                    <Select label="Category" value={selectedNameCat} onChange={(e) => setSelectedNameCat(e.target.value)}>
                      {categoryKeys.map((cat) => (
                        <MenuItem key={cat} value={cat}>
                          {cat} ({siteData.namesDatabase[cat]?.length || 0} rows)
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} sm={5} md={6}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Filter names in this category..."
                    value={nameSearch}
                    onChange={(e) => setNameSearch(e.target.value)}
                    InputProps={{
                      startAdornment: <Search sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={3} md={3}>
                  <Button fullWidth variant="contained" startIcon={<Add />} onClick={() => openNameModal(-1, null)}>
                    Add Name Entry
                  </Button>
                </Grid>
                <Grid item xs={12} sm={8} md={9}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Create a new name category (e.g. Royal, Vedic, Nature)..."
                    value={newCatName}
                    onChange={(e) => setNewCatName(e.target.value)}
                  />
                </Grid>
                <Grid item xs={12} sm={4} md={3}>
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() => {
                      const clean = newCatName.trim();
                      if (!clean) return;
                      if (siteData.namesDatabase?.[clean]) {
                        notify('Category already exists.', 'error');
                        return;
                      }
                      updateSection('namesDatabase', (p) => ({ ...p, [clean]: [] }));
                      setSelectedNameCat(clean);
                      setNewCatName('');
                      notify(`Created category "${clean}".`);
                    }}
                  >
                    New Category
                  </Button>
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Assign &ldquo;{selectedNameCat}&rdquo; to Website Pages:
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                {['boy', 'girl', 'indian', 'modern', 'zodiac'].map((realmKey) => {
                  const arr = siteData.genderCategories?.[realmKey] || [];
                  const isAssigned = arr.some((c) => c.name === selectedNameCat);
                  return (
                    <Chip
                      key={realmKey}
                      label={`${realmKey.toUpperCase()} PAGE ${isAssigned ? '✓' : '+'}`}
                      clickable
                      onClick={() => {
                        updateSection('genderCategories', (prev) => {
                          const current = prev?.[realmKey] || [];
                          const next = isAssigned
                            ? current.filter((c) => c.name !== selectedNameCat)
                            : [...current, { name: selectedNameCat }];
                          return { ...prev, [realmKey]: next };
                        });
                        notify(`${isAssigned ? 'Removed' : 'Assigned'} "${selectedNameCat}" ${isAssigned ? 'from' : 'to'} ${realmKey} page.`);
                      }}
                      sx={{
                        borderRadius: '2px',
                        fontWeight: 700,
                        bgcolor: isAssigned ? '#008CA8' : 'transparent',
                        color: isAssigned ? '#FFFFFF' : 'text.secondary',
                        border: `1px solid ${isAssigned ? '#008CA8' : custom.borderLight}`,
                      }}
                    />
                  );
                })}
              </Box>
            </Paper>

            <Grid container spacing={2}>
              {currentCatNames.map(({ item, idx }) => (
                <Grid item xs={12} sm={6} lg={4} key={`${selectedNameCat}-${idx}`}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.2,
                      borderRadius: '2px',
                      bgcolor: custom.cardWhite,
                      border: `1px solid ${custom.borderLight}`,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                        <Chip label={`Zodiac: ${item.zodiac || 'N/A'}`} size="small" sx={{ borderRadius: '2px', fontSize: '0.7rem' }} />
                        <Box>
                          <IconButton size="small" onClick={() => openNameModal(idx, item)}>
                            <Edit fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="error" onClick={() => deleteNameEntry(idx)}>
                            <Delete fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>

                      {item.boy && (
                        <Box sx={{ mb: 1, p: 1, bgcolor: alpha('#008CA8', 0.05), borderLeft: '2px solid #008CA8' }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#008CA8' }}>
                            Boy: {item.boy} ({item.boy_popularity || 'Popular'})
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {item.boy_meaning}
                          </Typography>
                        </Box>
                      )}

                      {item.girl && (
                        <Box sx={{ p: 1, bgcolor: alpha('#E91E8E', 0.05), borderLeft: '2px solid #E91E8E' }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#E91E8E' }}>
                            Girl: {item.girl} ({item.girl_popularity || 'Popular'})
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            {item.girl_meaning}
                          </Typography>
                        </Box>
                      )}
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* 8. BLOGS & CATEGORIES */}
        {activeTab === 'blogs' && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* AI Blog Studio */}
            <Paper
              elevation={0}
              className="luxury-corner-tick"
              sx={{
                p: 3,
                borderRadius: '2px',
                bgcolor: custom.cardWhite,
                border: `1px solid ${alpha('#008CA8', 0.35)}`,
                borderTop: '3px solid #008CA8',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AutoFixHigh sx={{ color: '#008CA8' }} />
                  <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                    AI Blog Generator Studio
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                  <Chip
                    label={
                      siteData.admin?.openaiApiKey || siteData.admin?.hasOpenaiKey
                        ? `OpenAI (${siteData.admin?.openaiModel || 'gpt-4o-mini'}) + DALL-E 3 Ready`
                        : siteData.admin?.geminiApiKey || siteData.admin?.hasGeminiKey
                        ? 'Gemini Live AI Active'
                        : 'Built-in Editorial AI Active'
                    }
                    size="small"
                    sx={{ borderRadius: '2px', bgcolor: alpha('#008CA8', 0.1), color: '#008CA8', fontWeight: 700 }}
                  />
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<VpnKey sx={{ fontSize: 15 }} />}
                    onClick={() => setShowAiKeysInline((s) => !s)}
                    sx={{ borderRadius: '2px', fontSize: '0.75rem' }}
                  >
                    {showAiKeysInline ? 'Hide AI Keys' : 'Configure GPT / Gemini Keys'}
                  </Button>
                </Box>
              </Box>

              {showAiKeysInline && (
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    mb: 2.5,
                    borderRadius: '2px',
                    bgcolor: alpha('#008CA8', 0.04),
                    border: `1px dashed ${alpha('#008CA8', 0.35)}`,
                  }}
                >
                  <Grid container spacing={1.5} alignItems="center">
                    <Grid item xs={12} sm={4}>
                      <FormControl fullWidth size="small">
                        <InputLabel>AI Provider</InputLabel>
                        <Select
                          label="AI Provider"
                          value={siteData.admin?.aiProvider || 'auto'}
                          onChange={(e) => updateSection('admin', (p) => ({ ...p, aiProvider: e.target.value }))}
                        >
                          <MenuItem value="auto">Auto (OpenAI → Gemini → Built-in)</MenuItem>
                          <MenuItem value="openai">OpenAI (GPT + DALL-E 3)</MenuItem>
                          <MenuItem value="gemini">Google Gemini</MenuItem>
                          <MenuItem value="local">Built-in Editorial AI</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        size="small"
                        type="password"
                        label="OpenAI (GPT) API Key"
                        placeholder="sk-..."
                        value={siteData.admin?.openaiApiKey || ''}
                        onChange={(e) => updateSection('admin', (p) => ({ ...p, openaiApiKey: e.target.value }))}
                      />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <TextField
                        fullWidth
                        size="small"
                        type="password"
                        label="Google Gemini API Key"
                        placeholder="AIza..."
                        value={siteData.admin?.geminiApiKey || ''}
                        onChange={(e) => updateSection('admin', (p) => ({ ...p, geminiApiKey: e.target.value }))}
                      />
                    </Grid>
                  </Grid>
                </Paper>
              )}

              <Grid container spacing={2.5} alignItems="flex-start">
                <Grid item xs={12} md={7}>
                  <Grid container spacing={1.8}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Blog Heading / Title (e.g. 50 Auspicious Sanskrit Baby Boy Names for 2026)"
                        value={aiTopic}
                        onChange={(e) => {
                          setAiTopic(e.target.value);
                          if (aiPreviewImage) setAiPreviewImage('');
                        }}
                      />
                      <FormControlLabel
                        sx={{ mt: 0.4 }}
                        control={
                          <Checkbox
                            size="small"
                            checked={aiKeepExactHeading}
                            onChange={(e) => setAiKeepExactHeading(e.target.checked)}
                          />
                        }
                        label={
                          <Typography variant="caption" color="text.secondary">
                            Use this exact heading as the published blog title (and generate content &amp; image to match it)
                          </Typography>
                        }
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Target Category</InputLabel>
                        <Select label="Target Category" value={aiCategory} onChange={(e) => setAiCategory(e.target.value)}>
                          {(siteData.blogCategories || []).filter((c) => c.id !== 'all').map((c) => (
                            <MenuItem key={c.id} value={c.id}>
                              {c.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Editorial Tone</InputLabel>
                        <Select label="Editorial Tone" value={aiTone} onChange={(e) => setAiTone(e.target.value)}>
                          <MenuItem value="Editorial & Warm">Editorial &amp; Warm</MenuItem>
                          <MenuItem value="Vedic & Spiritual">Vedic &amp; Spiritual</MenuItem>
                          <MenuItem value="Modern & Minimalist">Modern &amp; Minimalist</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Optional Focus Keywords (comma separated)"
                        placeholder="Sanskrit, Rohini Nakshatra, Modern Boy Names"
                        value={aiKeywords}
                        onChange={(e) => setAiKeywords(e.target.value)}
                      />
                    </Grid>

                    {/* Image Mode Toggle: AI Generate vs Auto vs Custom */}
                    <Grid item xs={12}>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        Cover Image Source
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 1.5 }}>
                        <Button
                          size="small"
                          variant={aiImageMode === 'ai' ? 'contained' : 'outlined'}
                          startIcon={<ImageIcon sx={{ fontSize: 16 }} />}
                          onClick={() => setAiImageMode('ai')}
                          sx={{ borderRadius: '2px' }}
                        >
                          AI Generate Image (DALL-E 3)
                        </Button>
                        <Button
                          size="small"
                          variant={aiImageMode === 'auto' ? 'contained' : 'outlined'}
                          onClick={() => setAiImageMode('auto')}
                          sx={{ borderRadius: '2px' }}
                        >
                          Auto-Pick Topic Photo
                        </Button>
                        <Button
                          size="small"
                          variant={aiImageMode === 'custom' ? 'contained' : 'outlined'}
                          onClick={() => setAiImageMode('custom')}
                          sx={{ borderRadius: '2px' }}
                        >
                          Upload / Custom URL
                        </Button>
                      </Box>

                      {aiImageMode === 'ai' ? (
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                            <Button
                              size="small"
                              variant="outlined"
                              disabled={aiImageGenerating}
                              startIcon={aiImageGenerating ? <CircularProgress size={14} /> : <AutoFixHigh sx={{ fontSize: 16 }} />}
                              onClick={handleGenerateCoverImageOnly}
                              sx={{ borderRadius: '2px' }}
                            >
                              {aiImageGenerating
                                ? 'Generating AI Image...'
                                : aiPreviewImage
                                ? 'Regenerate AI Image'
                                : 'Preview AI Image Now'}
                            </Button>
                            {!siteData.admin?.openaiApiKey && (
                              <Typography variant="caption" color="warning.main">
                                Requires OpenAI (GPT) API key above
                              </Typography>
                            )}
                          </Box>
                          <FormControlLabel
                            control={
                              <Checkbox
                                size="small"
                                checked={aiIncludeInlineImage}
                                onChange={(e) => setAiIncludeInlineImage(e.target.checked)}
                              />
                            }
                            label={
                              <Typography variant="caption" color="text.secondary">
                                Also generate a second inline AI illustration inside the article body
                              </Typography>
                            }
                          />
                        </Box>
                      ) : aiImageMode === 'auto' ? (
                        <Button
                          size="small"
                          variant="outlined"
                          startIcon={<Shuffle sx={{ fontSize: 16 }} />}
                          onClick={() => setAiImageSeed((s) => s + 1)}
                          sx={{ borderRadius: '2px' }}
                        >
                          Shuffle Auto Image
                        </Button>
                      ) : (
                        <Box sx={{ display: 'flex', gap: 1, flexDirection: { xs: 'column', sm: 'row' } }}>
                          <TextField
                            fullWidth
                            size="small"
                            placeholder="Paste custom image URL or upload file..."
                            value={aiCustomImage}
                            onChange={(e) => setAiCustomImage(e.target.value)}
                          />
                          <Button
                            variant="outlined"
                            startIcon={<CloudUpload />}
                            onClick={() => aiImageInputRef.current?.click()}
                            sx={{ borderRadius: '2px', whiteSpace: 'nowrap' }}
                          >
                            Upload Image
                          </Button>
                          <input ref={aiImageInputRef} type="file" accept="image/*" hidden onChange={handleAiImageUpload} />
                        </Box>
                      )}
                    </Grid>

                    <Grid item xs={12}>
                      <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', pt: 0.5 }}>
                        <Button
                          variant="contained"
                          disabled={aiGenerating}
                          startIcon={aiGenerating ? <CircularProgress size={16} color="inherit" /> : <AutoFixHigh />}
                          onClick={() => handleGenerateAiBlog(false)}
                          sx={{ borderRadius: '2px' }}
                        >
                          {aiGenerating ? 'Generating Blog & Image...' : 'Generate & Review in Editor'}
                        </Button>
                        <Button
                          variant="outlined"
                          disabled={aiGenerating}
                          onClick={() => handleGenerateAiBlog(true)}
                          sx={{ borderRadius: '2px', borderColor: '#E91E8E', color: '#E91E8E' }}
                        >
                          Generate &amp; Publish Live
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </Grid>

                {/* Live Cover Image Preview */}
                <Grid item xs={12} md={5}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', display: 'block', mb: 1, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                    Cover Image Preview
                  </Typography>
                  <Box
                    sx={{
                      border: `1px solid ${custom.borderLight}`,
                      borderRadius: '2px',
                      overflow: 'hidden',
                      height: 220,
                      bgcolor: alpha('#008CA8', 0.04),
                      position: 'relative',
                    }}
                  >
                    <Box
                      component="img"
                      src={
                        aiImageMode === 'custom' && aiCustomImage.trim()
                          ? aiCustomImage.trim()
                          : aiImageMode === 'ai' && aiPreviewImage
                          ? aiPreviewImage
                          : pickAutoImageForTopic(aiTopic, aiCategory, aiImageSeed)
                      }
                      alt="Blog cover preview"
                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {aiImageMode === 'ai' && !aiPreviewImage && (
                      <Box
                        sx={{
                          position: 'absolute',
                          bottom: 8,
                          left: 8,
                          right: 8,
                          px: 1.2,
                          py: 0.6,
                          bgcolor: 'rgba(15, 23, 42, 0.78)',
                          color: '#fff',
                          borderRadius: '2px',
                          fontSize: '0.72rem',
                        }}
                      >
                        DALL-E 3 will generate a custom cover image from your heading when you click Preview or Generate.
                      </Box>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            {/* Blog Categories CRUD */}
            <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
              <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 1.5 }}>
                Blog Categories
              </Typography>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                {(siteData.blogCategories || []).map((cat) => (
                  <Chip
                    key={cat.id}
                    label={`${cat.label} (${cat.id})`}
                    onDelete={
                      cat.id === 'all'
                        ? undefined
                        : () => {
                            updateSection('blogCategories', (p) => p.filter((c) => c.id !== cat.id));
                            notify(`Removed category "${cat.label}".`);
                          }
                    }
                    sx={{ borderRadius: '2px', fontWeight: 600 }}
                  />
                ))}
              </Box>
              <Box sx={{ display: 'flex', gap: 1, maxWidth: 460, flexDirection: { xs: 'column', sm: 'row' } }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="New blog category label (e.g. Vedic Rituals)..."
                  value={newBlogCatLabel}
                  onChange={(e) => setNewBlogCatLabel(e.target.value)}
                />
                <Button
                  variant="outlined"
                  startIcon={<Add />}
                  onClick={() => {
                    const label = newBlogCatLabel.trim();
                    if (!label) return;
                    const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
                    if (!id || (siteData.blogCategories || []).some((c) => c.id === id)) {
                      notify('Category already exists or invalid name.', 'error');
                      return;
                    }
                    updateSection('blogCategories', (p) => [...(p || []), { id, label }]);
                    setNewBlogCatLabel('');
                    notify(`Added blog category "${label}".`);
                  }}
                >
                  Add
                </Button>
              </Box>
            </Paper>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5 }}>
              <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                Editorial Blog Posts ({siteData.blogPosts?.length || 0})
              </Typography>
              <Button variant="contained" startIcon={<Add />} onClick={() => openBlogModal(-1, null)}>
                New Blog Post
              </Button>
            </Box>

            <Grid container spacing={2.5}>
              {(siteData.blogPosts || []).map((post, idx) => (
                <Grid item xs={12} md={6} key={post.id || idx}>
                  <Paper elevation={0} sx={{ p: 2.5, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}`, display: 'flex', gap: 2 }}>
                    <Box
                      component="img"
                      src={post.featuredImage}
                      alt={post.title}
                      sx={{ width: 100, height: 100, objectFit: 'cover', flexShrink: 0, borderRadius: '2px' }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                        <Chip label={post.category} size="small" sx={{ borderRadius: '2px', mb: 0.8 }} />
                        <Box sx={{ flexShrink: 0 }}>
                          <IconButton size="small" onClick={() => openBlogModal(idx, post)}>
                            <Edit fontSize="small" />
                          </IconButton>
                          <IconButton size="small" color="error" onClick={() => deleteBlogEntry(idx)}>
                            <Delete fontSize="small" />
                          </IconButton>
                        </Box>
                      </Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, fontFamily: '"Philosopher", serif', lineHeight: 1.25, mb: 0.5 }}>
                        {post.title}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                        /{post.slug} • {post.readTime}
                      </Typography>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}

        {/* 9. ABOUT US PAGE */}
        {activeTab === 'about' && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2 }}>
                  About Us Hero &amp; Standard
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <TextField
                    fullWidth
                    label="Eyebrow"
                    value={siteData.about.eyebrow}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, eyebrow: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Headline Prefix"
                    value={siteData.about.headlinePrefix}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, headlinePrefix: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Headline Highlight"
                    value={siteData.about.headlineHighlight}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, headlineHighlight: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Intro Paragraph"
                    value={siteData.about.intro}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, intro: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Standard Section Title"
                    value={siteData.about.standardTitle}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, standardTitle: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Standard Section Description"
                    value={siteData.about.standardDesc}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, standardDesc: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Concierge Card Title"
                    value={siteData.about.conciergeTitle}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, conciergeTitle: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    multiline
                    rows={2}
                    label="Concierge Card Description"
                    value={siteData.about.conciergeDesc}
                    onChange={(e) => updateSection('about', (p) => ({ ...p, conciergeDesc: e.target.value }))}
                  />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}`, mb: 3 }}>
                <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2 }}>
                  About Stats &amp; Three Pillars
                </Typography>
                <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                  {(siteData.about.stats || []).map((st, idx) => (
                    <Grid item xs={6} key={idx}>
                      <TextField
                        fullWidth
                        size="small"
                        label={`Stat #${idx + 1} Value`}
                        value={st.value}
                        sx={{ mb: 1 }}
                        onChange={(e) =>
                          updateSection('about', (p) => {
                            const stats = [...p.stats];
                            stats[idx] = { ...stats[idx], value: e.target.value };
                            return { ...p, stats };
                          })
                        }
                      />
                      <TextField
                        fullWidth
                        size="small"
                        label="Label"
                        value={st.label}
                        onChange={(e) =>
                          updateSection('about', (p) => {
                            const stats = [...p.stats];
                            stats[idx] = { ...stats[idx], label: e.target.value };
                            return { ...p, stats };
                          })
                        }
                      />
                    </Grid>
                  ))}
                </Grid>

                <Divider sx={{ my: 2 }} />

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {(siteData.about.pillars || []).map((pl, idx) => (
                    <Paper key={idx} elevation={0} sx={{ p: 1.5, border: `1px solid ${custom.borderLight}` }}>
                      <TextField
                        fullWidth
                        size="small"
                        label={`Pillar ${pl.num} Title`}
                        value={pl.title}
                        sx={{ mb: 1 }}
                        onChange={(e) =>
                          updateSection('about', (p) => {
                            const pillars = [...p.pillars];
                            pillars[idx] = { ...pillars[idx], title: e.target.value };
                            return { ...p, pillars };
                          })
                        }
                      />
                      <TextField
                        fullWidth
                        size="small"
                        multiline
                        rows={2}
                        label="Description"
                        value={pl.desc}
                        onChange={(e) =>
                          updateSection('about', (p) => {
                            const pillars = [...p.pillars];
                            pillars[idx] = { ...pillars[idx], desc: e.target.value };
                            return { ...p, pillars };
                          })
                        }
                      />
                    </Paper>
                  ))}
                </Box>
              </Paper>

              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h6" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 1.5 }}>
                  Atelier Promises (One per line)
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={6}
                  value={(siteData.about.promises || []).join('\n')}
                  onChange={(e) =>
                    updateSection('about', (p) => ({
                      ...p,
                      promises: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                    }))
                  }
                />
              </Paper>
            </Grid>
          </Grid>
        )}

        {/* 10. TERMS & FOOTER */}
        {activeTab === 'terms' && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={5}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, mb: 2 }}>
                  Footer &amp; Contact Details
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Footer Brand Description"
                    value={siteData.footer.description}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, description: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Phone Display"
                    value={siteData.footer.phone}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, phone: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Email Display"
                    value={siteData.footer.email}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, email: e.target.value, emailHref: `mailto:${e.target.value}` }))}
                  />
                  <TextField
                    fullWidth
                    label="Location"
                    value={siteData.footer.location}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, location: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Facebook URL"
                    value={siteData.footer.facebookUrl}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, facebookUrl: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Instagram URL"
                    value={siteData.footer.instagramUrl}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, instagramUrl: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Twitter / X URL"
                    value={siteData.footer.twitterUrl}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, twitterUrl: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="WhatsApp URL"
                    value={siteData.footer.whatsappUrl}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, whatsappUrl: e.target.value }))}
                  />
                  <TextField
                    fullWidth
                    label="Copyright Text"
                    value={siteData.footer.copyrightText}
                    onChange={(e) => updateSection('footer', (p) => ({ ...p, copyrightText: e.target.value }))}
                  />
                </Box>
              </Paper>
            </Grid>

            <Grid item xs={12} md={7}>
              <Paper elevation={0} sx={{ p: 3, borderRadius: '2px', bgcolor: custom.cardWhite, border: `1px solid ${custom.borderLight}` }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                  <Typography variant="h5" sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
                    Terms &amp; Conditions Clauses
                  </Typography>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Add />}
                    onClick={() =>
                      updateSection('terms', (p) => ({
                        ...p,
                        sections: [
                          ...(p.sections || []),
                          {
                            id: `clause-${Date.now()}`,
                            num: String((p.sections?.length || 0) + 1).padStart(2, '0'),
                            title: 'New Legal Clause',
                            content: ['Enter clause details here.'],
                          },
                        ],
                      }))
                    }
                  >
                    Add Clause
                  </Button>
                </Box>

                <Grid container spacing={1.5} sx={{ mb: 2.5 }}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Terms Badge"
                      value={siteData.terms.badge}
                      onChange={(e) => updateSection('terms', (p) => ({ ...p, badge: e.target.value }))}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      size="small"
                      label="Effective Date"
                      value={siteData.terms.effectiveDate}
                      onChange={(e) => updateSection('terms', (p) => ({ ...p, effectiveDate: e.target.value }))}
                    />
                  </Grid>
                </Grid>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {(siteData.terms.sections || []).map((sec, idx) => (
                    <Paper key={sec.id || idx} elevation={0} sx={{ p: 2, borderRadius: '2px', border: `1px solid ${custom.borderLight}` }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.2 }}>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#008CA8' }}>
                          Clause {sec.num}
                        </Typography>
                        <IconButton
                          size="small"
                          color="error"
                          onClick={() =>
                            updateSection('terms', (p) => ({
                              ...p,
                              sections: p.sections.filter((_, i) => i !== idx),
                            }))
                          }
                        >
                          <Delete fontSize="small" />
                        </IconButton>
                      </Box>
                      <TextField
                        fullWidth
                        size="small"
                        label="Clause Title"
                        value={sec.title}
                        sx={{ mb: 1.2 }}
                        onChange={(e) =>
                          updateSection('terms', (p) => {
                            const sections = [...p.sections];
                            sections[idx] = { ...sections[idx], title: e.target.value };
                            return { ...p, sections };
                          })
                        }
                      />
                      <TextField
                        fullWidth
                        size="small"
                        multiline
                        rows={3}
                        label="Paragraphs (separate paragraphs with blank line)"
                        value={(sec.content || []).join('\n\n')}
                        onChange={(e) =>
                          updateSection('terms', (p) => {
                            const sections = [...p.sections];
                            sections[idx] = {
                              ...sections[idx],
                              content: e.target.value.split(/\n\s*\n/).filter((x) => x.trim() !== ''),
                            };
                            return { ...p, sections };
                          })
                        }
                      />
                    </Paper>
                  ))}
                </Box>
              </Paper>
            </Grid>
          </Grid>
        )}
      </Container>
      </Box>

      {/* NAME ENTRY DIALOG */}
      <Dialog open={nameDialog.open} onClose={() => setNameDialog({ open: false, index: -1, data: null })} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700 }}>
          {nameDialog.index >= 0 ? 'Edit Name Entry' : `Add Name to ${selectedNameCat}`}
        </DialogTitle>
        <DialogContent dividers>
          {nameDialog.data && (
            <Grid container spacing={2} sx={{ pt: 0.5 }}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Boy Name"
                  value={nameDialog.data.boy || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, boy: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Boy Popularity (Trending/Popular/Classic)"
                  value={nameDialog.data.boy_popularity || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, boy_popularity: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Boy Meaning"
                  value={nameDialog.data.boy_meaning || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, boy_meaning: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Girl Name"
                  value={nameDialog.data.girl || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, girl: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Girl Popularity (Trending/Popular/Classic)"
                  value={nameDialog.data.girl_popularity || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, girl_popularity: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Girl Meaning"
                  value={nameDialog.data.girl_meaning || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, girl_meaning: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="Zodiac (Rashi)"
                  value={nameDialog.data.zodiac || ''}
                  onChange={(e) => setNameDialog((d) => ({ ...d, data: { ...d.data, zodiac: e.target.value } }))}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setNameDialog({ open: false, index: -1, data: null })}>Cancel</Button>
          <Button variant="contained" startIcon={<Save />} onClick={saveNameEntry}>
            Save Entry
          </Button>
        </DialogActions>
      </Dialog>

      {/* BLOG POST DIALOG */}
      <Dialog open={blogDialog.open} onClose={() => setBlogDialog({ open: false, index: -1, data: null })} maxWidth="md" fullWidth>
        <DialogTitle sx={{ fontFamily: '"Philosopher", serif', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
          <span>{blogDialog.index >= 0 ? 'Edit Blog Post' : 'Create Blog Post'}</span>
          {blogDialog.data && (
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Button
                size="small"
                variant="outlined"
                disabled={aiDialogGenerating}
                startIcon={aiDialogGenerating ? <CircularProgress size={14} /> : <AutoFixHigh sx={{ fontSize: 16 }} />}
                onClick={() => handleRegenerateDialogFromHeading('content')}
                sx={{ borderRadius: '2px', fontSize: '0.74rem' }}
              >
                Regenerate Blog from Heading
              </Button>
              <Button
                size="small"
                variant="outlined"
                disabled={aiDialogGenerating}
                startIcon={<ImageIcon sx={{ fontSize: 16 }} />}
                onClick={() => handleRegenerateDialogFromHeading('image')}
                sx={{ borderRadius: '2px', fontSize: '0.74rem', borderColor: '#008CA8', color: '#008CA8' }}
              >
                Generate Image for Heading
              </Button>
            </Box>
          )}
        </DialogTitle>
        <DialogContent dividers>
          {blogDialog.data && (
            <Grid container spacing={2} sx={{ pt: 0.5 }}>
              <Grid item xs={12} sm={8}>
                <TextField
                  fullWidth
                  size="small"
                  label="Blog Heading / Title"
                  value={blogDialog.data.title || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, title: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="URL Slug"
                  value={blogDialog.data.slug || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, slug: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <FormControl fullWidth size="small">
                  <InputLabel>Category</InputLabel>
                  <Select
                    label="Category"
                    value={blogDialog.data.category || 'guides'}
                    onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, category: e.target.value } }))}
                  >
                    {(siteData.blogCategories || []).filter((c) => c.id !== 'all').map((cat) => (
                      <MenuItem key={cat.id} value={cat.id}>
                        {cat.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={6} sm={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Read Time"
                  value={blogDialog.data.readTime || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, readTime: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={6} sm={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Published Date"
                  value={blogDialog.data.publishedAt || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, publishedAt: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  multiline
                  rows={2}
                  label="Excerpt"
                  value={blogDialog.data.excerpt || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, excerpt: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Featured Image URL (or Generated Data URL)"
                  value={blogDialog.data.featuredImage || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, featuredImage: e.target.value } }))}
                />
                {blogDialog.data.featuredImage && (
                  <Box
                    component="img"
                    src={blogDialog.data.featuredImage}
                    alt="Blog cover preview"
                    sx={{
                      mt: 1,
                      width: '100%',
                      height: 110,
                      objectFit: 'cover',
                      borderRadius: '2px',
                      border: `1px solid ${custom.borderLight}`,
                    }}
                  />
                )}
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  size="small"
                  label="Tags (comma separated)"
                  value={(blogDialog.data.tags || []).join(', ')}
                  onChange={(e) =>
                    setBlogDialog((d) => ({
                      ...d,
                      data: {
                        ...d.data,
                        tags: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                      },
                    }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Author Name"
                  value={blogDialog.data.author?.name || ''}
                  onChange={(e) =>
                    setBlogDialog((d) => ({
                      ...d,
                      data: { ...d.data, author: { ...d.data.author, name: e.target.value } },
                    }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Author Role"
                  value={blogDialog.data.author?.role || ''}
                  onChange={(e) =>
                    setBlogDialog((d) => ({
                      ...d,
                      data: { ...d.data, author: { ...d.data.author, role: e.target.value } },
                    }))
                  }
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  size="small"
                  label="Author Avatar URL"
                  value={blogDialog.data.author?.avatar || ''}
                  onChange={(e) =>
                    setBlogDialog((d) => ({
                      ...d,
                      data: { ...d.data, author: { ...d.data.author, avatar: e.target.value } },
                    }))
                  }
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  label="SEO Meta Description"
                  value={blogDialog.data.metaDescription || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, metaDescription: e.target.value } }))}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  size="small"
                  multiline
                  rows={6}
                  label="Article HTML Content"
                  value={blogDialog.data.content || ''}
                  onChange={(e) => setBlogDialog((d) => ({ ...d, data: { ...d.data, content: e.target.value } }))}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setBlogDialog({ open: false, index: -1, data: null })}>Cancel</Button>
          <Button variant="contained" startIcon={<Save />} onClick={saveBlogEntry}>
            Save Post
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={toast.open}
        autoHideDuration={3000}
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity={toast.severity} sx={{ borderRadius: '2px' }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
