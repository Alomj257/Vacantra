import mongoose from 'mongoose';

// Small key/value counters (for example the all-time unique visitor total, which must outlive the 13-month visitor rows).
const CounterSchema = new mongoose.Schema({ key: { type: String, required: true, unique: true }, total: { type: Number, default: 0 } });
export default mongoose.models.Counter || mongoose.model('Counter', CounterSchema);
