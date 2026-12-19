const fs = require('fs');
const path = require('path');
const { getDBStatus } = require('../config/db');
const SiteConfig = require('../models/SiteConfig');
const BlogPost = require('../models/BlogPost');
const NameCategory = require('../models/NameCategory');

const FALLBACK_DIR = path.join(__dirname, '..', 'data');
const FALLBACK_FILE = path.join(FALLBACK_DIR, 'cms-fallback.json');

const CONFIG_SECTIONS = [
  'branding',
  'seo',
  'home',
  'showcase',
  'about',
  'terms',
  'footer',
  'genderCategories',
  'blogCategories',
];

function isMongoReady() {
  return getDBStatus().connected;
}

function readFallback() {
  try {
    if (fs.existsSync(FALLBACK_FILE)) {
      return JSON.parse(fs.readFileSync(FALLBACK_FILE, 'utf8'));
    }
  } catch (err) {
    console.warn('[CMS Fallback] Read failed:', err.message);
  }
  return null;
}

function writeFallback(data) {
  try {
    if (!fs.existsSync(FALLBACK_DIR)) {
      fs.mkdirSync(FALLBACK_DIR, { recursive: true });
    }
    fs.writeFileSync(FALLBACK_FILE, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.warn('[CMS Fallback] Write failed:', err.message);
  }
}

function sanitizeAdminForPublic(admin = {}) {
  const hasOpenaiKey = Boolean((admin.openaiApiKey || process.env.OPENAI_API_KEY || '').trim());
  const hasGeminiKey = Boolean((admin.geminiApiKey || process.env.GEMINI_API_KEY || '').trim());
  return {
    aiProvider: admin.aiProvider || 'auto',
    openaiModel: admin.openaiModel || 'gpt-4o-mini',
    hasOpenaiKey,
    hasGeminiKey,
  };
}

async function getRawAdmin() {
  if (isMongoReady()) {
    const doc = await SiteConfig.findOne({ key: 'primary' }).lean();
    return doc?.admin || { passcode: '2026', aiProvider: 'auto', openaiModel: 'gpt-4o-mini', openaiApiKey: '', geminiApiKey: '' };
  }
  const fb = readFallback();
  return fb?.admin || { passcode: '2026', aiProvider: 'auto', openaiModel: 'gpt-4o-mini', openaiApiKey: '', geminiApiKey: '' };
}

async function hasCmsData() {
  if (isMongoReady()) {
    const doc = await SiteConfig.findOne({ key: 'primary' }).lean();
    return Boolean(doc);
  }
  return Boolean(readFallback());
}

async function getPublicCmsData() {
  if (isMongoReady()) {
    const [configDoc, blogDocs, nameDocs] = await Promise.all([
      SiteConfig.findOne({ key: 'primary' }).lean(),
      BlogPost.find({}).sort({ orderIndex: 1, createdAt: -1 }).lean(),
      NameCategory.find({}).lean(),
    ]);

    if (!configDoc) return null;

    const namesDatabase = {};
    for (const cat of nameDocs) {
      namesDatabase[cat.categoryKey] = cat.entries || [];
    }

    return {
      admin: sanitizeAdminForPublic(configDoc.admin),
      branding: configDoc.branding || {},
      seo: configDoc.seo || {},
      home: configDoc.home || {},
      showcase: configDoc.showcase || {},
      about: configDoc.about || {},
      terms: configDoc.terms || {},
      footer: configDoc.footer || {},
      genderCategories: configDoc.genderCategories || [],
      blogCategories: configDoc.blogCategories || [],
      namesDatabase,
      blogPosts: blogDocs.map(({ _id, __v, orderIndex, ...rest }) => rest),
    };
  }

  const fb = readFallback();
  if (!fb) return null;
  return {
    ...fb,
    admin: sanitizeAdminForPublic(fb.admin),
  };
}

async function importFullCms(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Invalid CMS payload.');
  }

  if (isMongoReady()) {
    const existing = await SiteConfig.findOne({ key: 'primary' }).lean();
    const mergedAdmin = {
      passcode: payload.admin?.passcode || existing?.admin?.passcode || '2026',
      aiProvider: payload.admin?.aiProvider || existing?.admin?.aiProvider || 'auto',
      openaiApiKey:
        payload.admin?.openaiApiKey !== undefined
          ? payload.admin.openaiApiKey
          : existing?.admin?.openaiApiKey || '',
      openaiModel: payload.admin?.openaiModel || existing?.admin?.openaiModel || 'gpt-4o-mini',
      geminiApiKey:
        payload.admin?.geminiApiKey !== undefined
          ? payload.admin.geminiApiKey
          : existing?.admin?.geminiApiKey || '',
    };

    const configUpdate = { key: 'primary', admin: mergedAdmin };
    for (const sec of CONFIG_SECTIONS) {
      if (payload[sec] !== undefined) {
        configUpdate[sec] = payload[sec];
      }
    }

    await SiteConfig.findOneAndUpdate({ key: 'primary' }, { $set: configUpdate }, { upsert: true, new: true });

    if (Array.isArray(payload.blogPosts)) {
      await BlogPost.deleteMany({});
      if (payload.blogPosts.length > 0) {
        const docs = payload.blogPosts.map((post, idx) => ({
          ...post,
          id: post.id || `post-${Date.now()}-${idx}`,
          orderIndex: idx,
        }));
        await BlogPost.insertMany(docs, { ordered: false });
      }
    }

    if (payload.namesDatabase && typeof payload.namesDatabase === 'object') {
      await NameCategory.deleteMany({});
      const catDocs = Object.entries(payload.namesDatabase).map(([categoryKey, entries]) => ({
        categoryKey,
        entries: Array.isArray(entries) ? entries : [],
      }));
      if (catDocs.length > 0) {
        await NameCategory.insertMany(catDocs, { ordered: false });
      }
    }

    return await getPublicCmsData();
  }

  const existing = readFallback() || {};
  const next = {
    ...existing,
    ...payload,
    admin: {
      ...(existing.admin || {}),
      ...(payload.admin || {}),
    },
  };
  writeFallback(next);
  return await getPublicCmsData();
}

async function seedIfEmpty(payload) {
  const exists = await hasCmsData();
  if (exists) {
    return await getPublicCmsData();
  }
  return await importFullCms(payload);
}

async function updateAdminSettings(patch) {
  const current = await getRawAdmin();
  const nextAdmin = { ...current };
  if (patch.passcode !== undefined && patch.passcode !== '') nextAdmin.passcode = patch.passcode;
  if (patch.aiProvider !== undefined) nextAdmin.aiProvider = patch.aiProvider;
  if (patch.openaiModel !== undefined) nextAdmin.openaiModel = patch.openaiModel;
  if (patch.openaiApiKey !== undefined) nextAdmin.openaiApiKey = patch.openaiApiKey;
  if (patch.geminiApiKey !== undefined) nextAdmin.geminiApiKey = patch.geminiApiKey;

  if (isMongoReady()) {
    await SiteConfig.findOneAndUpdate(
      { key: 'primary' },
      { $set: { admin: nextAdmin } },
      { upsert: true, new: true }
    );
  } else {
    const fb = readFallback() || {};
    fb.admin = nextAdmin;
    writeFallback(fb);
  }

  return sanitizeAdminForPublic(nextAdmin);
}

async function updateSection(sectionKey, value) {
  if (sectionKey === 'admin') {
    return await updateAdminSettings(value);
  }

  if (isMongoReady()) {
    if (sectionKey === 'namesDatabase') {
      await NameCategory.deleteMany({});
      const catDocs = Object.entries(value || {}).map(([categoryKey, entries]) => ({
        categoryKey,
        entries: Array.isArray(entries) ? entries : [],
      }));
      if (catDocs.length > 0) {
        await NameCategory.insertMany(catDocs, { ordered: false });
      }
      return value;
    }

    if (sectionKey === 'blogPosts') {
      await BlogPost.deleteMany({});
      if (Array.isArray(value) && value.length > 0) {
        const docs = value.map((post, idx) => ({
          ...post,
          id: post.id || `post-${Date.now()}-${idx}`,
          orderIndex: idx,
        }));
        await BlogPost.insertMany(docs, { ordered: false });
      }
      return value;
    }

    if (CONFIG_SECTIONS.includes(sectionKey)) {
      await SiteConfig.findOneAndUpdate(
        { key: 'primary' },
        { $set: { [sectionKey]: value } },
        { upsert: true, new: true }
      );
      return value;
    }

    throw new Error(`Unknown CMS section: ${sectionKey}`);
  }

  const fb = readFallback() || {};
  fb[sectionKey] = value;
  writeFallback(fb);
  return value;
}

async function prependBlogPost(post) {
  const newPost = {
    ...post,
    id: post.id || `post-${Date.now()}`,
  };

  if (isMongoReady()) {
    await BlogPost.updateMany({}, { $inc: { orderIndex: 1 } });
    await BlogPost.create({ ...newPost, orderIndex: 0 });
    return newPost;
  }

  const fb = readFallback() || {};
  fb.blogPosts = [newPost, ...(fb.blogPosts || [])];
  writeFallback(fb);
  return newPost;
}

module.exports = {
  getRawAdmin,
  getPublicCmsData,
  importFullCms,
  seedIfEmpty,
  updateAdminSettings,
  updateSection,
  prependBlogPost,
  sanitizeAdminForPublic,
};
