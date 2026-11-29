import mongoose from 'mongoose';

// One row per anonymous visitor per day (no cookies, no IP stored: only a one-way daily hash).
const VisitorSchema = new mongoose.Schema(
  {
    day: { type: String, required: true }, // YYYY-MM-DD (server time)
    vid: { type: String, required: true }, // sha256(ip + user agent + day + secret), truncated
    source: { type: String, default: 'direct' }, // whatsapp, search, facebook, instagram, telegram, x, linkedin, youtube, other, direct
    landing: { type: String, default: '/' },
    pages: { type: Number, default: 1 },
  },
  { timestamps: true }
);
VisitorSchema.index({ day: 1, vid: 1 }, { unique: true });
VisitorSchema.index({ day: 1, source: 1 });
VisitorSchema.index({ createdAt: 1 }, { expireAfterSeconds: 400 * 86400 }); // keep ~13 months

export default mongoose.models.Visitor || mongoose.model('Visitor', VisitorSchema);
