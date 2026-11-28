import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import Job from '@/models/Job';
import Post from '@/models/Post';
import Subscriber from '@/models/Subscriber';
import Message from '@/models/Message';
import JobSubmission from '@/models/JobSubmission';

export const dynamic = 'force-dynamic';

export async function GET() {
  if (!(await requireAdmin())) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  try {
    await connectDB();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const [published, drafts, expired, posts, subscribers, unread, views, recent, topViewed, pending, requests, messages, activity] = await Promise.all([
      Job.countDocuments({ status: 'published', $or: [{ deadline: null }, { deadline: { $gte: today } }] }),
      Job.countDocuments({ status: 'draft' }),
      Job.countDocuments({ status: 'published', deadline: { $lt: today } }),
      Post.countDocuments({ status: 'published' }),
      Subscriber.countDocuments({ active: true }),
      Message.countDocuments({ read: false }),
      Job.aggregate([{ $group: { _id: null, total: { $sum: '$views' } } }]),
      Job.find().sort({ createdAt: -1 }).limit(6).select('title company status deadline createdAt').lean(),
      Job.find().sort({ views: -1 }).limit(5).select('title company views').lean(),
      JobSubmission.countDocuments({ status: 'pending' }),
      JobSubmission.find({ status: 'pending' }).sort({ createdAt: -1 }).limit(4).select('title company createdAt').lean(),
      Message.find().sort({ createdAt: -1 }).limit(4).select('name subject read createdAt').lean(),
      Job.aggregate([
        { $match: { createdAt: { $gte: new Date(Date.now() - 13 * 86400000 - today.getHours() * 3600000) } } },
        { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } }, n: { $sum: 1 } } },
      ]),
    ]);
    return NextResponse.json(
      JSON.parse(JSON.stringify({ published, drafts, expired, posts, subscribers, unread, views: views[0]?.total || 0, recent, topViewed, pending, requests, messages, activity }))
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
