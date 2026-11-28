import mongoose from 'mongoose';

// Job-seeker success story shown on the home page. Managed in Admin -> Success stories.
const StorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    role: { type: String, default: '', trim: true, maxlength: 100 }, // e.g. "Data Analyst"
    company: { type: String, default: '', trim: true, maxlength: 100 }, // where they got hired
    quote: { type: String, required: true, trim: true, maxlength: 400 },
    result: { type: String, default: '', trim: true, maxlength: 60 }, // short badge, e.g. "Hired in 3 weeks"
    photo: { type: String, default: '' }, // optional; initials are shown when empty
    order: { type: Number, default: 0 }, // lower number shows first
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    demo: { type: Boolean, default: false }, // true for seeded sample stories
  },
  { timestamps: true }
);

export default mongoose.models.Story || mongoose.model('Story', StorySchema);
