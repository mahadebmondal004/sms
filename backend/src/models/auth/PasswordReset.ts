import mongoose, { Schema } from 'mongoose';

const PasswordResetSchema = new Schema({
  tenantId: { type: Schema.Types.ObjectId, required: true },
  branchId: { type: Schema.Types.ObjectId, required: true }
}, { strict: false, timestamps: true });

export const PasswordReset = mongoose.models.PasswordReset || mongoose.model('PasswordReset', PasswordResetSchema);
export default PasswordReset;
