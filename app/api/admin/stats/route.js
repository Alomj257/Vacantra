import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { requireAdmin } from '@/lib/auth';
import Job from '@/models/Job';
import Post from '@/models/Post';
import Subscriber from '@/models/Subscriber';
import Message from '@/models/Message';
import JobSubmission from '@/models/JobSubmission';
import Visitor from '@/models/Visitor';
import Counter from '@/models/Counter';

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
    // unique visitors per day (anonymous), with the WhatsApp share
    const dayKey = (n) => new Date(Date.now() - n * 86400000).toISOString().slice(0, 10);
    const since = dayKey(29);
    const [perDay, bySource] = await Promise.all([
      Visitor.aggregate([{ $match: { day: { $gte: since } } }, { $group: { _id: '$day', n: { $sum: 1 }, wa: { $sum: { $cond: [{ $eq: ['$source', 'whatsapp'] }, 1, 0] } } } }]),
      Visitor.aggregate([{ $match: { day: { $gte: since } } }, { $group: { _id: '$source', n: { $sum: 1 } } }, { $sort: { n: -1 } }]),
    ]);
    const dmap = Object.fromEntries(perDay.map((d) => [d._id, d]));
    const daily = Array.from({ length: 14 }, (_, i) => { const k = dayKey(13 - i); return { day: k, n: dmap[k]?.n || 0, wa: dmap[k]?.wa || 0 }; });
    const sum = (n, f) => Array.from({ length: n }, (_, i) => dmap[dayKey(i)]?.[f] || 0).reduce((a, b) => a + b, 0);
    const counter = await Counter.findOne({ key: 'visitors' }).lean();
    const total = Math.max(counter?.total || 0, await Visitor.estimatedDocumentCount());
    const visitors = { total, today: sum(1, 'n'), todayWa: sum(1, 'wa'), d7: sum(7, 'n'), d7Wa: sum(7, 'wa'), d30: sum(30, 'n'), d30Wa: sum(30, 'wa'), daily, sources: bySource };
    return NextResponse.json(
      JSON.parse(JSON.stringify({ published, drafts, expired, posts, subscribers, unread, views: views[0]?.total || 0, recent, topViewed, pending, requests, messages, activity, visitors }))
    );
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
