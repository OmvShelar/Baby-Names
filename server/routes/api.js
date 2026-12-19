const express = require('express');
const { getDBStatus } = require('../config/db');
const cmsStore = require('../services/cmsStore');
const aiBlogService = require('../services/aiBlogService');
const { signAdminToken, requireAdmin } = require('../middleware/adminAuth');

const router = express.Router();

function maskSecret(val) {
  if (!val || val.length < 8) return val ? '••••' : '';
  return `${val.slice(0, 5)}••••${val.slice(-4)}`;
}

// Health & DB status
router.get('/health', (req, res) => {
  res.json({
    ok: true,
    db: getDBStatus(),
    timestamp: new Date().toISOString(),
  });
});

// Public CMS read
router.get('/cms', async (req, res) => {
  try {
    const data = await cmsStore.getPublicCmsData();
    if (!data) {
      return res.json({ empty: true, db: getDBStatus() });
    }
    return res.json({ empty: false, data, db: getDBStatus() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Initial seed only when DB/fallback is empty
router.post('/cms/seed', async (req, res) => {
  try {
    const payload = req.body;
    if (!payload || typeof payload !== 'object') {
      return res.status(400).json({ error: 'Seed payload is required.' });
    }
    const data = await cmsStore.seedIfEmpty(payload);
    return res.json({ ok: true, data, db: getDBStatus() });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Admin passcode unlock -> returns signed session token
router.post('/admin/unlock', async (req, res) => {
  try {
    const { passcode } = req.body || {};
    const admin = await cmsStore.getRawAdmin();
    const expected = admin?.passcode || '2026';
    if (String(passcode || '') !== String(expected)) {
      return res.status(401).json({ error: 'Invalid passcode. Default passcode is 2026.' });
    }
    const token = signAdminToken();
    return res.json({ ok: true, token });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Protected admin settings read (masked keys + config)
router.get('/admin/settings', requireAdmin, async (req, res) => {
  try {
    const admin = await cmsStore.getRawAdmin();
    return res.json({
      passcode: admin.passcode || '2026',
      aiProvider: admin.aiProvider || 'auto',
      openaiModel: admin.openaiModel || 'gpt-4o-mini',
      hasOpenaiKey: Boolean((admin.openaiApiKey || process.env.OPENAI_API_KEY || '').trim()),
      hasGeminiKey: Boolean((admin.geminiApiKey || process.env.GEMINI_API_KEY || '').trim()),
      openaiKeyMasked: maskSecret(admin.openaiApiKey || process.env.OPENAI_API_KEY || ''),
      geminiKeyMasked: maskSecret(admin.geminiApiKey || process.env.GEMINI_API_KEY || ''),
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Protected admin settings update
router.put('/admin/settings', requireAdmin, async (req, res) => {
  try {
    const updated = await cmsStore.updateAdminSettings(req.body || {});
    return res.json({ ok: true, admin: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Protected CMS section update (handles every website section, namesDatabase, blogPosts, etc.)
router.put('/cms/section/:sectionKey', requireAdmin, async (req, res) => {
  try {
    const { sectionKey } = req.params;
    const { value } = req.body || {};
    const updated = await cmsStore.updateSection(sectionKey, value);
    return res.json({ ok: true, sectionKey, value: updated });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Protected full CMS import
router.post('/cms/import', requireAdmin, async (req, res) => {
  try {
    const data = await cmsStore.importFullCms(req.body);
    return res.json({ ok: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Protected full CMS reset
router.post('/cms/reset', requireAdmin, async (req, res) => {
  try {
    const data = await cmsStore.importFullCms(req.body);
    return res.json({ ok: true, data });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// Protected server-side AI Blog + Image generation
router.post('/ai/generate-blog', requireAdmin, async (req, res) => {
  try {
    const result = await aiBlogService.generateBlog(req.body || {});
    return res.json({ ok: true, ...result });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// Protected server-side AI Cover Image generation
router.post('/ai/generate-image', requireAdmin, async (req, res) => {
  try {
    const result = await aiBlogService.generateImageOnly(req.body || {});
    return res.json({ ok: true, ...result });
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

module.exports = router;
