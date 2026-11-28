import Job from '@/models/Job';
import Post from '@/models/Post';
import Page from '@/models/Page';
import Subscriber from '@/models/Subscriber';
import Message from '@/models/Message';
import JobSubmission from '@/models/JobSubmission';
import Story from '@/models/Story';
import { slugify } from '@/lib/utils';

const strip = ({ _id, __v, createdAt, updatedAt, views, notifiedAt, ...rest }) => rest;

const toArray = (v) =>
  Array.isArray(v) ? v.map((s) => String(s).trim()).filter(Boolean) : String(v || '').split(',').map((s) => s.trim()).filter(Boolean);

// Config for the generic admin CRUD API (/api/admin/[resource]).
export const RESOURCES = {
  jobs: {
    Model: Job,
    search: ['title', 'company', 'location', 'category'],
    statusField: 'status',
    slugFrom: (b) => `${b.title} ${b.company}`,
    clean: (b) => {
      const d = strip(b);
      // Partial-update safe: only normalise fields that were actually sent.
      if ('skills' in d) d.skills = toArray(d.skills);
      ['salaryMin', 'salaryMax', 'openings'].forEach((k) => {
        if (k in d) d[k] = Number(d[k]) || 0;
      });
      if ('openings' in d && !d.openings) d.openings = 1;
      if ('deadline' in d) d.deadline = d.deadline ? new Date(d.deadline) : null;
      return d;
    },
  },
  posts: {
    Model: Post,
    search: ['title', 'category'],
    statusField: 'status',
    slugFrom: (b) => b.title,
    clean: (b) => {
      const d = strip(b);
      if ('tags' in d) d.tags = toArray(d.tags);
      return d;
    },
  },
  pages: {
    Model: Page,
    search: ['title', 'slug'],
    statusField: 'status',
    slugFrom: (b) => b.slug || b.title,
    clean: (b) => strip(b),
  },
  stories: {
    Model: Story,
    search: ['name', 'role', 'company', 'quote'],
    statusField: 'status',
    clean: (b) => {
      const d = strip(b);
      if ('order' in d) d.order = Number(d.order) || 0;
      delete d.demo;
      return d;
    },
  },
  subscribers: {
    Model: Subscriber,
    search: ['email'],
    clean: (b) => strip(b),
    readOnlyCreate: false,
  },
  submissions: {
    Model: JobSubmission,
    search: ['title', 'company', 'contactName', 'contactEmail'],
    statusField: 'status',
    clean: (b) => strip(b),
  },
  messages: {
    Model: Message,
    search: ['name', 'email', 'subject'],
    clean: (b) => strip(b),
  },
};

export async function uniqueSlug(Model, base, excludeId) {
  const root = slugify(base) || 'item';
  let slug = root;
  let i = 2;
  // eslint-disable-next-line no-await-in-loop
  while (await Model.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) })) {
    slug = `${root}-${i++}`;
  }
  return slug;
}
