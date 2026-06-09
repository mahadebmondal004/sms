import mongoose, { Schema } from 'mongoose';

const SiblingConcessionSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true },
  branchId: { type: Schema.Types.ObjectId, required: true }
}, { strict: false, timestamps: true });

export const SiblingConcession = mongoose.models.SiblingConcession || mongoose.model('SiblingConcession', SiblingConcessionSchema);
export default SiblingConcession;
