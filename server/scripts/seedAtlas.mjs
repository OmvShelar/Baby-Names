import 'dotenv/config';
import { createRequire } from 'module';
import { DEFAULT_SITE_DATA } from '../../src/data/defaultSiteData.js';

const require = createRequire(import.meta.url);
const mongoose = require('mongoose');
const { connectDB } = require('../config/db.js');
const cmsStore = require('../services/cmsStore.js');
const SiteConfig = require('../models/SiteConfig.js');
const BlogPost = require('../models/BlogPost.js');
const NameCategory = require('../models/NameCategory.js');

async function run() {
  const connected = await connectDB();
  if (!connected) {
    console.error('Could not connect to MongoDB Atlas.');
    process.exit(1);
  }

  await cmsStore.seedIfEmpty(DEFAULT_SITE_DATA);

  const [sc, bp, nc] = await Promise.all([
    SiteConfig.countDocuments(),
    BlogPost.countDocuments(),
    NameCategory.countDocuments(),
  ]);

  console.log('MongoDB Atlas CMS seeded successfully:', {
    SiteConfig: sc,
    BlogPost: bp,
    NameCategory: nc,
  });

  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
