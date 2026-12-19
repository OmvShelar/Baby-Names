const mongoose = require('mongoose');

const NameCategorySchema = new mongoose.Schema(
  {
    categoryKey: { type: String, required: true, unique: true },
    entries: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NameCategory', NameCategorySchema);
