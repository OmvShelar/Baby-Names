const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..');
const BUILD_DIR = path.join(ROOT_DIR, 'build');
const INDEX_HTML_PATH = path.join(BUILD_DIR, 'index.html');
const SITE_URL = (process.env.SITE_URL || 'https://www.pickbabyname10.in').replace(/\/+$/, '');
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

if (!fs.existsSync(INDEX_HTML_PATH)) {
  console.error('build/index.html not found. Run react-scripts build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function extractBlogPosts() {
  const blogsPath = path.join(ROOT_DIR, 'src', 'data', 'blogsData.js');
  if (!fs.existsSync(blogsPath)) return [];
  const raw = fs.readFileSync(blogsPath, 'utf8');
  const posts = [];
  const blockRegex = /slug:\s*'([^']+)'[\s\S]*?title:\s*'([^']+)'[\s\S]*?excerpt:\s*'([^']+)'[\s\S]*?featuredImage:\s*'([^']+)'[\s\S]*?metaDescription:\s*'([^']+)'/g;
  let match;
  while ((match = blockRegex.exec(raw)) !== null) {
    posts.push({
      route: `/blogs/${match[1]}`,
      title: `${match[2]} | PickBaby Name`,
      description: match[5] || match[3],
      keywords: 'baby naming blog, sanskrit baby names, 2026 baby names, PickBaby Name',
      ogImage: match[4] || DEFAULT_IMAGE,
      ogType: 'article',
    });
  }
  return posts;
}

const STATIC_ROUTES = [
  {
    route: '/boy-names',
    title: 'PickBaby Name | 25,000+ Baby Boy Names (2026) | Unique & Vedic Boy Names',
    description: 'Discover the perfect baby boy name with PickBaby Name. Strong, meaningful, Vedic, and contemporary boy names with meanings and zodiac insights.',
    keywords: 'PickBaby Name, baby boy names, boy names 2026, sanskrit boy names, modern boy names, hindu boy names, unique boy names, indian boy names',
  },
  {
    route: '/girl-names',
    title: 'PickBaby Name | 28,000+ Baby Girl Names (2026) | Elegant & Vedic Girl Names',
    description: 'Explore 28,000+ elegant baby girl names with PickBaby Name. Timeless Sanskrit goddess names, sweet modern picks, astrology rashi syllables, and detailed meanings.',
    keywords: 'PickBaby Name, baby girl names, girl names 2026, sanskrit girl names, hindu girl names, modern girl names, goddess names for girl, indian girl names',
  },
  {
    route: '/indian-names',
    title: '18,000+ Indian & Sanskrit Baby Names (2026) | Vedic, Hindu & Cultural Heritage Names',
    description: 'Discover traditional and cultural Indian and Sanskrit baby names for boys and girls. Revered Vedic meanings, deity names, and Nakshatra connections.',
    keywords: 'indian baby names, sanskrit baby names, hindu baby names 2026, vedic baby names, traditional indian names, god and goddess baby names',
  },
  {
    route: '/modern-names',
    title: 'Modern Baby Names 2026 | Contemporary, Trendy & Short Names for Boys & Girls',
    description: 'Explore 10,000+ modern baby names for 2026. Stylish, sleek, globally admired 2-syllable names with uplifting meanings for boys and girls.',
    keywords: 'modern baby names, trendy baby names 2026, unique baby names, short baby names, cool baby names, contemporary baby names',
  },
  {
    route: '/zodiac-names',
    title: 'Zodiac & Rashi Baby Names 2026 | Astrological Nakshatra Syllables for Boys & Girls',
    description: 'Choose auspicious baby names based on Vedic Moon Signs (Rashi) and Nakshatras. Complete guide to lucky letters for Aries, Taurus, Gemini, and all 12 rashis.',
    keywords: 'zodiac baby names, rashi baby names, nakshatra baby names, astrology names 2026, lucky letter baby names, vedic astrology baby names',
  },
  {
    route: '/blogs',
    title: 'Baby Naming Blog & Editorial Guides (2026) | PickBaby Name',
    description: 'Comprehensive articles, expert guides, and astrological insights to help parents choose modern, meaningful, and cultural baby names.',
    keywords: 'baby naming blog, 2026 baby names trends, rashi letters guide, sanskrit baby names meanings, twin baby names',
  },
  {
    route: '/about',
    title: 'About Us | PickBaby Name Atelier — Our Heritage & Naming Philosophy',
    description: 'Learn about PickBaby Name Atelier: our mission to unite Vedic Sanskrit heritage, Jyotish Rashi wisdom, and contemporary global elegance for expecting parents.',
    keywords: 'About PickBaby Name, baby naming atelier, sanskrit baby names research, vedic naming philosophy',
  },
  {
    route: '/terms',
    title: 'Terms & Conditions | PickBaby Name Atelier',
    description: 'Read the Terms & Conditions, privacy-first local storage policy, and cultural/astrological disclaimers for PickBaby Name Atelier.',
    keywords: 'PickBaby Name terms and conditions, privacy policy, baby names legal terms',
  },
  {
    route: '/favorites',
    title: 'My Baby Names Shortlist | PickBaby Name',
    description: 'View, organize, and share your personalized baby names shortlist with your partner.',
    keywords: 'baby names shortlist, favorite baby names, saved baby names',
  },
  {
    route: '/privacy-policy',
    title: 'Privacy Policy & Advertising Disclosure | PickBaby Name',
    description: 'Read the Privacy Policy, cookie usage, and Google AdSense advertising disclosure for PickBaby Name Atelier.',
    keywords: 'PickBaby Name privacy policy, Google AdSense cookies, baby names privacy',
  },
  {
    route: '/admin',
    title: 'Admin Control Center | PickBaby Name Atelier',
    description: 'Private administration portal for PickBaby Name Atelier.',
    keywords: 'admin',
    noIndex: true,
  },
];

function renderRouteHtml(cfg) {
  const canonicalUrl = `${SITE_URL}${cfg.route}`;
  const titleEsc = escapeHtml(cfg.title);
  const descEsc = escapeHtml(cfg.description);
  const kwEsc = escapeHtml(cfg.keywords || '');
  const imgEsc = escapeHtml(cfg.ogImage || DEFAULT_IMAGE);
  const robotsVal = cfg.noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleEsc}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${descEsc}" />`);
  html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i, `<meta name="keywords" content="${kwEsc}" />`);
  html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${robotsVal}" />`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${cfg.ogType || 'website'}" />`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${titleEsc}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${descEsc}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${imgEsc}" />`);
  html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${titleEsc}" />`);
  html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${descEsc}" />`);
  html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${imgEsc}" />`);
  return html;
}

const blogRoutes = extractBlogPosts();
const allRoutes = [...STATIC_ROUTES, ...blogRoutes];

allRoutes.forEach((cfg) => {
  const outDir = path.join(BUILD_DIR, cfg.route.replace(/^\/+/, ''));
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), renderRouteHtml(cfg), 'utf8');
});

console.log(`Generated ${allRoutes.length} pre-rendered SEO route HTML files in build/.`);
