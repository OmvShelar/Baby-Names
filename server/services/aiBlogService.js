const cmsStore = require('./cmsStore');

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

function pickAutoImageForTopic(topic = '', category = 'guides', seed = 0) {
  const text = `${topic} ${category}`.toLowerCase();
  let pool = CURATED_IMAGES.baby;
  if (/shiva|krishna|lakshmi|saraswati|ganesh|vedic|sanskrit|god|goddess|heritage|mantra|sacred/.test(text)) {
    pool = CURATED_IMAGES.spiritual;
  } else if (/zodiac|rashi|nakshatra|astrology|star|moon|constellation|cosmic/.test(text)) {
    pool = CURATED_IMAGES.astrology;
  } else if (/nature|modern|flower|river|forest|sky|earth|global/.test(text)) {
    pool = CURATED_IMAGES.nature;
  }
  return pool[Math.abs(seed) % pool.length];
}

function slugify(text) {
  return (text || 'baby-naming-guide')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 72);
}

function parseJsonResponse(rawText) {
  if (!rawText) return null;
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  return JSON.parse(cleaned);
}

function buildJsonPrompt({ heading, keepExactHeading, tone, keywords }) {
  const headingRule = keepExactHeading
    ? `Use this exact title for "title": "${heading}".`
    : `Create a compelling SEO headline inspired by: "${heading}".`;

  return `You are the senior editor for PickBaby Name Atelier (a luxury Vedic & Modern baby naming website).
Write a complete, SEO-friendly, well-structured blog article about: "${heading}".
${headingRule}
Tone: ${tone}.
Target Keywords: ${keywords || 'baby names, meanings, sanskrit, modern, 2026'}.

Return ONLY valid JSON with these exact keys:
{
  "title": "blog article headline",
  "slug": "url-friendly-slug",
  "excerpt": "engaging 2-sentence summary",
  "readTime": "6 min read",
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "metaDescription": "150-char SEO meta description",
  "imagePrompt": "A rich, warm editorial photography/illustration prompt depicting the theme of '${heading}' for a luxury baby naming magazine cover. No text, no letters, no watermarks.",
  "inlineImagePrompt": "A soft, artistic minimalist illustration or lifestyle scene representing baby naming heritage and '${heading}'. No text, no watermarks.",
  "content": "rich HTML using <h2>, <h3>, <p>, <ul><li><strong>...</strong></li></ul>, <blockquote>. Include specific baby names with their meanings and origins."
}`;
}

function buildLocalEditorialBlog({ heading, keepExactHeading, category, tone, keywords }) {
  const cleanHeading = heading.trim();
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

  const title = keepExactHeading
    ? cleanHeading
    : `${cleanHeading}: Curated Meanings, Origins & 2026 Naming Guide`;

  return {
    title,
    slug: slugify(title),
    excerpt: `${toneLead} explore thoughtfully researched insights and auspicious baby name inspiration around ${cleanHeading}.`,
    readTime: '5 min read',
    publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
    tags: Array.from(
      new Set([cleanHeading.split(' ').slice(0, 2).join(' '), ...kwList, 'Baby Names 2026', 'PickBaby Atelier'])
    ).slice(0, 5),
    metaDescription: `Discover ${cleanHeading} with PickBaby Name Atelier.`.slice(0, 158),
    imagePrompt: `Editorial luxury photography and warm serene baby aesthetic inspired by ${cleanHeading}, soft natural morning light, no text`,
    content: `
      <h2>Understanding the Essence of ${cleanHeading}</h2>
      <p>${toneLead} choosing a name connected to <strong>${cleanHeading}</strong> gives your child an identity rich in story, rhythm, and enduring poise.</p>
      <h3>Curated Name Highlights for ${cleanHeading}</h3>
      <ul>
        <li><strong>Vihaan (विहान):</strong> Meaning "first ray of the morning dawn" — radiant, hopeful, and crisp.</li>
        <li><strong>Saanvi (सान्वी):</strong> Meaning "Goddess Lakshmi; auspicious grace and abundance".</li>
        <li><strong>Advait (अद्वैत):</strong> Meaning "unique, non-dual cosmic harmony".</li>
        <li><strong>Kiara (कियारा):</strong> Meaning "luminous, clear, and cherished jewel".</li>
        <li><strong>Aarav (आरव):</strong> Meaning "peaceful, calm, and imbued with wisdom".</li>
      </ul>
      <blockquote>"A thoughtfully chosen name is the first blessing a family speaks over a child's life."</blockquote>
    `.trim(),
    category,
  };
}

async function generateWithOpenAI({ heading, keepExactHeading, category, tone, keywords, openaiApiKey, openaiModel }) {
  const prompt = buildJsonPrompt({ heading, keepExactHeading, tone, keywords });
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openaiApiKey.trim()}`,
    },
    body: JSON.stringify({
      model: openaiModel || 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      temperature: 0.75,
      messages: [
        { role: 'system', content: 'You are a senior baby-naming editorial writer. Always respond with valid JSON only.' },
        { role: 'user', content: prompt },
      ],
    }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `OpenAI HTTP ${res.status}`);
  }

  const json = await res.json();
  const parsed = parseJsonResponse(json?.choices?.[0]?.message?.content);
  if (!parsed?.title || !parsed?.content) {
    throw new Error('OpenAI returned incomplete blog JSON.');
  }

  const finalTitle = keepExactHeading ? heading.trim() : parsed.title;
  return {
    ...parsed,
    title: finalTitle,
    slug: slugify(parsed.slug || finalTitle),
    category,
    publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
  };
}

async function generateWithGemini({ heading, keepExactHeading, category, tone, keywords, geminiApiKey }) {
  const prompt = buildJsonPrompt({ heading, keepExactHeading, tone, keywords });
  const models = ['gemini-2.5-flash', 'gemini-2.0-flash'];
  let lastError = null;

  for (const model of models) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          geminiApiKey.trim()
        )}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );

      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        lastError = new Error(errBody?.error?.message || `Gemini HTTP ${res.status}`);
        continue;
      }

      const json = await res.json();
      const parsed = parseJsonResponse(json?.candidates?.[0]?.content?.parts?.[0]?.text);
      if (parsed?.title && parsed?.content) {
        const finalTitle = keepExactHeading ? heading.trim() : parsed.title;
        return {
          ...parsed,
          title: finalTitle,
          slug: slugify(parsed.slug || finalTitle),
          category,
          publishedAt: new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
        };
      }
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError || new Error('Gemini generation failed.');
}

async function generateImageWithOpenAI({ heading, customPrompt, tone = 'Editorial & Warm', openaiApiKey, size = '1792x1024' }) {
  if (!openaiApiKey?.trim()) {
    throw new Error('OpenAI API key is required for DALL-E 3 image generation.');
  }

  const prompt =
    customPrompt?.trim() ||
    `Warm, serene luxury editorial magazine cover photograph for a baby naming article titled "${heading.trim()}". ${tone} mood, soft natural morning light, tasteful botanical and family heritage details, high-end photography. Strictly no text, no words, no letters, no watermarks.`;

  const res = await fetch('https://api.openai.com/v1/images/generations', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${openaiApiKey.trim()}`,
    },
    body: JSON.stringify({
      model: 'dall-e-3',
      prompt,
      n: 1,
      size,
      response_format: 'b64_json',
    }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `OpenAI Image HTTP ${res.status}`);
  }

  const json = await res.json();
  const item = json?.data?.[0];
  if (item?.b64_json) {
    return `data:image/png;base64,${item.b64_json}`;
  }
  if (item?.url) {
    return item.url;
  }
  throw new Error('OpenAI returned no image data.');
}

async function resolveKeys(overrides = {}) {
  const admin = await cmsStore.getRawAdmin();
  return {
    aiProvider: overrides.aiProvider || admin.aiProvider || 'auto',
    openaiApiKey: (overrides.openaiApiKey || admin.openaiApiKey || process.env.OPENAI_API_KEY || '').trim(),
    openaiModel: overrides.openaiModel || admin.openaiModel || 'gpt-4o-mini',
    geminiApiKey: (overrides.geminiApiKey || admin.geminiApiKey || process.env.GEMINI_API_KEY || '').trim(),
  };
}

function injectInlineImage(htmlContent, imageUrl, altText) {
  if (!htmlContent || !imageUrl) return htmlContent;
  const figureHtml = `<figure style="margin: 2rem 0;"><img src="${imageUrl}" alt="${altText.replace(/"/g, '&quot;')}" style="width: 100%; border-radius: 4px; object-fit: cover; max-height: 420px;" /></figure>`;
  const idx = htmlContent.indexOf('</p>');
  if (idx !== -1) {
    return `${htmlContent.slice(0, idx + 4)}\n${figureHtml}\n${htmlContent.slice(idx + 4)}`;
  }
  return `${figureHtml}\n${htmlContent}`;
}

async function generateBlog(options = {}) {
  const {
    topic = '',
    keepExactHeading = true,
    category = 'guides',
    tone = 'Editorial & Warm',
    keywords = '',
    imageMode = 'auto',
    customImageUrl = '',
    imageSeed = 0,
    includeInlineImage = false,
    autoPublish = false,
  } = options;

  const heading = topic.trim();
  if (!heading) throw new Error('Blog heading/topic is required.');

  const keys = await resolveKeys(options);
  const warnings = [];
  let textProviderUsed = 'Built-in Editorial AI';
  let imageProviderUsed = 'Curated Topic Photo';
  let generated = null;

  const useOpenAI = keys.aiProvider === 'openai' || (keys.aiProvider === 'auto' && Boolean(keys.openaiApiKey));
  const useGemini = !useOpenAI && (keys.aiProvider === 'gemini' || (keys.aiProvider === 'auto' && Boolean(keys.geminiApiKey)));

  if (useOpenAI) {
    try {
      generated = await generateWithOpenAI({
        heading,
        keepExactHeading,
        category,
        tone,
        keywords,
        openaiApiKey: keys.openaiApiKey,
        openaiModel: keys.openaiModel,
      });
      textProviderUsed = `OpenAI (${keys.openaiModel})`;
    } catch (err) {
      warnings.push(`OpenAI text error: ${err.message}`);
    }
  } else if (useGemini) {
    try {
      generated = await generateWithGemini({
        heading,
        keepExactHeading,
        category,
        tone,
        keywords,
        geminiApiKey: keys.geminiApiKey,
      });
      textProviderUsed = 'Google Gemini';
    } catch (err) {
      warnings.push(`Gemini text error: ${err.message}`);
    }
  }

  if (!generated) {
    generated = buildLocalEditorialBlog({ heading, keepExactHeading, category, tone, keywords });
  }

  let featuredImage = pickAutoImageForTopic(generated.title || heading, category, imageSeed);

  if (imageMode === 'custom' && customImageUrl?.trim()) {
    featuredImage = customImageUrl.trim();
    imageProviderUsed = 'Custom Image';
  } else if (imageMode === 'ai') {
    if (keys.openaiApiKey) {
      try {
        featuredImage = await generateImageWithOpenAI({
          heading: generated.title || heading,
          customPrompt: generated.imagePrompt,
          tone,
          openaiApiKey: keys.openaiApiKey,
          size: '1792x1024',
        });
        imageProviderUsed = 'OpenAI DALL-E 3';
      } catch (err) {
        warnings.push(`AI Cover Image error: ${err.message}`);
        imageProviderUsed = 'Curated Topic Fallback';
      }
    } else {
      warnings.push('Add an OpenAI API key to generate DALL-E 3 images; used curated photo.');
      imageProviderUsed = 'Curated Topic Fallback';
    }
  }

  let finalContent = generated.content;
  if (includeInlineImage && keys.openaiApiKey) {
    try {
      const inlineUrl = await generateImageWithOpenAI({
        heading: generated.title || heading,
        customPrompt: generated.inlineImagePrompt,
        tone,
        openaiApiKey: keys.openaiApiKey,
        size: '1024x1024',
      });
      finalContent = injectInlineImage(finalContent, inlineUrl, generated.title || heading);
    } catch (err) {
      warnings.push(`Inline image skipped: ${err.message}`);
    }
  }

  const { imagePrompt, inlineImagePrompt, ...cleanGenerated } = generated;
  let post = {
    id: `post-${Date.now()}`,
    ...cleanGenerated,
    content: finalContent,
    featuredImage,
    author: {
      name: 'PickBaby Editorial Atelier',
      role: 'Onomastics & Naming Specialist',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
    },
  };

  if (autoPublish) {
    post = await cmsStore.prependBlogPost(post);
  }

  return {
    post,
    meta: {
      textProviderUsed,
      imageProviderUsed,
      warnings,
    },
  };
}

async function generateImageOnly({ heading, tone, customPrompt, openaiApiKey }) {
  const keys = await resolveKeys({ openaiApiKey });
  const imageUrl = await generateImageWithOpenAI({
    heading,
    customPrompt,
    tone,
    openaiApiKey: keys.openaiApiKey,
    size: '1792x1024',
  });
  return { imageUrl };
}

module.exports = {
  generateBlog,
  generateImageOnly,
};
