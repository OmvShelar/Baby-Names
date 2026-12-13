const CURATED_IMAGES = {
  spiritual: [
    'https://images.unsplash.com/photo-1620619767323-b95a89183081?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1545389336-cf090694435e?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80',
  ],
  astrology: [
    'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200&auto=format&fit=crop&q=80',
  ],
  baby: [
    'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=1200&auto=format&fit=crop&q=80',
  ],
  nature: [
    'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&auto=format&fit=crop&q=80',
  ],
};

export function pickAutoImageForTopic(topic = '', category = 'guides', seed = 0) {
  const text = `${topic} ${category}`.toLowerCase();
  let pool = CURATED_IMAGES.baby;
  if (/shiva|krishna|lakshmi|saraswati|ganesh|vedic|sanskrit|god|goddess|heritage|mantra/.test(text)) {
    pool = CURATED_IMAGES.spiritual;
  } else if (/zodiac|rashi|nakshatra|astrology|star|moon|constellation|cosmic/.test(text)) {
    pool = CURATED_IMAGES.astrology;
  } else if (/nature|modern|flower|river|forest|sky|earth|global/.test(text)) {
    pool = CURATED_IMAGES.nature;
  }
  return pool[Math.abs(seed) % pool.length];
}

export function slugify(text) {
  return (text || 'baby-naming-guide')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 72);
}

function buildLocalEditorialBlog({ topic, category, tone, keywords }) {
  const cleanTopic = topic.trim();
  const kwList = (keywords || '')
    .split(',')
    .map((k) => k.trim())
    .filter(Boolean);

  const toneLead =
    tone === 'Vedic & Spiritual'
      ? 'Rooted in timeless Sanskrit etymology and sacred acoustic vibration,'
      : tone === 'Modern & Minimalist'
      ? 'Designed for globally minded families seeking crisp, melodic brevity,'
      : 'Blending cultural heritage with effortless contemporary grace,';

  const title = `${cleanTopic}: Curated Meanings, Origins & 2026 Naming Guide`;
  const slug = slugify(cleanTopic);
  const excerpt = `${toneLead} explore thoughtfully researched insights and auspicious baby name inspiration around ${cleanTopic}.`;
  const metaDescription = `Discover ${cleanTopic} with PickBaby Name Atelier. ${excerpt}`;
  const tags = Array.from(new Set([cleanTopic.split(' ').slice(0, 2).join(' '), ...kwList, 'Baby Names 2026', 'PickBaby Atelier'])).slice(0, 5);

  const content = `
    <h2>Understanding the Essence of ${cleanTopic}</h2>
    <p>${toneLead} choosing a name connected to <strong>${cleanTopic}</strong> gives your child an identity rich in story, rhythm, and enduring poise. Expecting parents today look beyond fleeting popularity charts—seeking names that sound luminous aloud and carry authentic roots.</p>

    <h3>Key Qualities to Look For</h3>
    <ul>
      <li><strong>Phonetic Harmony:</strong> Notice how the initial syllable flows naturally with your family surname.</li>
      <li><strong>Timeless Meaning:</strong> Select a root meaning that inspires strength, compassion, wisdom, or inner light.</li>
      <li><strong>Global Pronunciation:</strong> Two- and three-syllable names travel effortlessly across cultures while preserving heritage.</li>
      ${kwList.slice(0, 3).map((kw) => `<li><strong>${kw} Inspiration:</strong> Weave ${kw} virtues into your shortlist for a deeply personal touch.</li>`).join('')}
    </ul>

    <h3>Curated Name Highlights for ${cleanTopic}</h3>
    <ul>
      <li><strong>Vihaan (विहान):</strong> Meaning "first ray of the morning dawn" — radiant, hopeful, and crisp.</li>
      <li><strong>Saanvi (सान्वी):</strong> Meaning "Goddess Lakshmi; auspicious grace and abundance".</li>
      <li><strong>Advait (अद्वैत):</strong> Meaning "unique, non-dual cosmic harmony".</li>
      <li><strong>Kiara (कियारा):</strong> Meaning "luminous, clear, and cherished jewel".</li>
      <li><strong>Aarav (आरव):</strong> Meaning "peaceful, calm, and imbued with wisdom".</li>
    </ul>

    <blockquote>"A thoughtfully chosen name is the first blessing a family speaks over a child's life—carrying heritage forward into a bright future."</blockquote>

    <h3>Finalizing Your Shortlist</h3>
    <p>Save your favorite contenders in the PickBaby Name Shortlist, test each pronunciation with our built-in audio chime, and share your top 3 picks with loved ones before welcoming your little miracle.</p>
  `.trim();

  return {
    title,
    slug,
    excerpt,
    readTime: '5 min read',
    publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
    tags,
    metaDescription,
    content,
    category,
  };
}

export async function generateAiBlogPost({
  topic,
  category = 'guides',
  tone = 'Editorial & Warm',
  keywords = '',
  imageMode = 'auto',
  customImageUrl = '',
  imageSeed = 0,
  geminiApiKey = '',
}) {
  const featuredImage =
    imageMode === 'custom' && customImageUrl?.trim()
      ? customImageUrl.trim()
      : pickAutoImageForTopic(topic, category, imageSeed);

  let generated = null;

  if (geminiApiKey?.trim()) {
    try {
      const prompt = `You are the senior editor for PickBaby Name Atelier (a luxury Vedic & Modern baby naming website).
Write a complete, SEO-friendly blog article about: "${topic}".
Tone: ${tone}.
Target Keywords: ${keywords || 'baby names, meanings, sanskrit, modern'}.
Return ONLY valid JSON with these exact keys:
{
  "title": "compelling headline",
  "slug": "url-friendly-slug",
  "excerpt": "2-sentence summary",
  "readTime": "6 min read",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "metaDescription": "150-char SEO meta description",
  "content": "rich HTML using <h2>, <h3>, <p>, <ul><li><strong>...</strong></li></ul>, <blockquote>"
}`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(geminiApiKey.trim())}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (res.ok) {
        const json = await res.json();
        const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          if (parsed?.title && parsed?.content) {
            generated = {
              ...parsed,
              slug: slugify(parsed.slug || parsed.title),
              category,
              publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
            };
          }
        }
      }
    } catch (err) {
      console.warn('Gemini API fallback to built-in editorial generator:', err);
    }
  }

  if (!generated) {
    generated = buildLocalEditorialBlog({ topic, category, tone, keywords });
  }

  return {
    id: `post-${Date.now()}`,
    ...generated,
    featuredImage,
    author: {
      name: 'PickBaby Editorial Atelier',
      role: 'Onomastics & Naming Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    },
  };
}
