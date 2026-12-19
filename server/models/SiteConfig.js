const mongoose = require('mongoose');

const SiteConfigSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    admin: {
      passcode: { type: String, default: '2026' },
      aiProvider: { type: String, default: 'auto' },
      openaiApiKey: { type: String, default: '' },
      openaiModel: { type: String, default: 'gpt-4o-mini' },
      geminiApiKey: { type: String, default: '' },
    },
    branding: { type: mongoose.Schema.Types.Mixed, default: {} },
    seo: { type: mongoose.Schema.Types.Mixed, default: {} },
    home: { type: mongoose.Schema.Types.Mixed, default: {} },
    showcase: { type: mongoose.Schema.Types.Mixed, default: {} },
    about: { type: mongoose.Schema.Types.Mixed, default: {} },
    terms: { type: mongoose.Schema.Types.Mixed, default: {} },
    footer: { type: mongoose.Schema.Types.Mixed, default: {} },
    genderCategories: { type: [mongoose.Schema.Types.Mixed], default: [] },
    blogCategories: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('SiteConfig', SiteConfigSchema);
