import mongoose from 'mongoose';

// Jobs sent in through the public "Post a job" form. They stay private until an admin reviews them
// and publishes a real Job from the admin panel.
const JobSubmissionSchema = new mongoose.Schema(
  {
    // submitter
    contactName: { type: String, required: true, trim: true, maxlength: 100 },
    contactEmail: { type: String, required: true, trim: true, lowercase: true },
    contactPhone: { type: String, default: '', trim: true, maxlength: 30 },

    // company
    company: { type: String, required: true, trim: true, maxlength: 120 },
    companyWebsite: { type: String, default: '', maxlength: 300 },
    companyLogo: { type: String, default: '', maxlength: 500 },

    // job
    title: { type: String, required: true, trim: true, maxlength: 160 },
    category: { type: String, default: 'Other' },
    jobType: { type: String, default: 'Full Time' },
    workMode: { type: String, default: 'On-site' },
    location: { type: String, default: '', maxlength: 160 },
    experienceLevel: { type: String, default: 'Any' },
    experience: { type: String, default: '', maxlength: 60 },
    education: { type: String, default: '', maxlength: 120 },
    skills: { type: String, default: '', maxlength: 400 },
    openings: { type: Number, default: 1 },
    salaryText: { type: String, default: '', maxlength: 120 },
    description: { type: String, required: true, maxlength: 8000 },
    applyUrl: { type: String, default: '', maxlength: 500 },
    applyEmail: { type: String, default: '', maxlength: 160 },
    deadline: { type: Date, default: null },

    // review
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending', index: true },
    adminNote: { type: String, default: '', maxlength: 1000 },
    jobId: { type: String, default: '' },
  },
  { timestamps: true }
);

export default mongoose.models.JobSubmission || mongoose.model('JobSubmission', JobSubmissionSchema);
