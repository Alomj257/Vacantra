import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 180 },
    slug: { type: String, required: true, unique: true, index: true },
    excerpt: { type: String, default: '', maxlength: 400 },
    content: { type: String, required: true },
    category: { type: String, default: 'Career Growth', index: true },
    tags: { type: [String], default: [] },
    author: { type: String, default: 'Vacantra Editorial Team' },
    metaDescription: { type: String, default: '', maxlength: 200 },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    notifiedAt: { type: Date, default: null }, // set once subscribers have been emailed
  },
  { timestamps: true }
);

export default mongoose.models.Post || mongoose.model('Post', PostSchema);
