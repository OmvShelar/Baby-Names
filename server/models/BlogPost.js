const mongoose = require('mongoose');

const BlogPostSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, index: true },
    category: { type: String, default: 'guides' },
    excerpt: { type: String, default: '' },
    content: { type: String, default: '' },
    featuredImage: { type: String, default: '' },
    readTime: { type: String, default: '5 min read' },
    publishedAt: { type: String, default: '' },
    tags: { type: [String], default: [] },
    metaDescription: { type: String, default: '' },
    author: {
      name: { type: String, default: 'PickBaby Editorial Atelier' },
      role: { type: String, default: 'Onomastics & Naming Specialist' },
      avatar: {
        type: String,
        default: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80',
      },
    },
    orderIndex: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('BlogPost', BlogPostSchema);
