import mongoose from 'mongoose';

// Editable static pages (About, Privacy Policy, Terms, Disclaimer, ...)
const PageSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, index: true },
    content: { type: String, required: true },
    metaDescription: { type: String, default: '', maxlength: 200 },
    showInFooter: { type: Boolean, default: true },
    status: { type: String, enum: ['published', 'draft'], default: 'published' },
  },
  { timestamps: true }
);

export default mongoose.models.Page || mongoose.model('Page', PageSchema);
