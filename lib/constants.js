export const SITE = {
  name: 'Vacantra',
  tagline: 'Where Opportunity Meets Ambition',
  description:
    'Vacantra is a free job listing platform. Discover fresh job openings, check your resume for free, and get career advice to take your next step with confidence.',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
};

export const CATEGORIES = [
  'Software & IT',
  'Data & Analytics',
  'Design & Creative',
  'Marketing & Sales',
  'Finance & Accounting',
  'Human Resources',
  'Customer Support',
  'Operations & Logistics',
  'Healthcare',
  'Education',
  'Engineering',
  'Government',
  'Other',
];

export const JOB_TYPES = ['Full Time', 'Part Time', 'Contract', 'Internship', 'Freelance', 'Temporary'];
export const WORK_MODES = ['On-site', 'Remote', 'Hybrid'];
export const EXP_LEVELS = ['Fresher', 'Junior (1-3 yrs)', 'Mid (3-6 yrs)', 'Senior (6+ yrs)', 'Any'];
export const SALARY_PERIODS = ['year', 'month', 'week', 'hour'];
export const JOB_STATUS = ['published', 'draft'];

export const POST_CATEGORIES = ['Resume Tips', 'Interview Prep', 'Career Growth', 'Job Search', 'Safety & Scams', 'Workplace'];
