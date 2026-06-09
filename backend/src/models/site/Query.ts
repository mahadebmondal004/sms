import mongoose, { Schema } from 'mongoose';

const QuerySchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true },
  branchId: { type: Schema.Types.ObjectId, required: true }
}, { strict: false, timestamps: true });

export const Query = mongoose.models.Query || mongoose.model('Query', QuerySchema);
export default Query;
