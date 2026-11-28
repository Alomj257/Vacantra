import mongoose from 'mongoose';

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, index: true },
    company: { type: String, required: true, trim: true, maxlength: 120 },
    companyLogo: { type: String, default: '' },
    companyWebsite: { type: String, default: '' },

    location: { type: String, default: '', trim: true },
    workMode: { type: String, default: 'On-site' },
    jobType: { type: String, default: 'Full Time' },
    category: { type: String, default: 'Other', index: true },

    experienceLevel: { type: String, default: 'Any' },
    experience: { type: String, default: '' }, // e.g. "2-4 years"
    education: { type: String, default: '' },
    skills: { type: [String], default: [] },
    openings: { type: Number, default: 1 },

    salaryMin: { type: Number, default: 0 },
    salaryMax: { type: Number, default: 0 },
    salaryCurrency: { type: String, default: 'INR' },
    salaryPeriod: { type: String, default: 'year' },
    salaryText: { type: String, default: '' }, // free text override, e.g. "Not disclosed"

    shortDescription: { type: String, required: true, maxlength: 400 },
    description: { type: String, required: true },
    howToApply: { type: String, default: '' },
    applyUrl: { type: String, default: '' },
    applyEmail: { type: String, default: '' },

    source: { type: String, default: '' }, // where the job was originally published
    sourceUrl: { type: String, default: '' },

    deadline: { type: Date, default: null },
    status: { type: String, enum: ['published', 'draft'], default: 'published', index: true },
    featured: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    notifiedAt: { type: Date, default: null }, // set once subscribers have been emailed
  },
  { timestamps: true }
);

JobSchema.index({ title: 'text', company: 'text', skills: 'text', location: 'text', shortDescription: 'text' });
JobSchema.index({ status: 1, createdAt: -1 });

export default mongoose.models.Job || mongoose.model('Job', JobSchema);
