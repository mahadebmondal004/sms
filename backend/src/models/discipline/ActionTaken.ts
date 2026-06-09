import mongoose, { Schema, Document } from 'mongoose';

export interface IActionTaken extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  studentName?: any;
  warningLevel?: any;
  issuedDate?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ActionTakenSchema = new Schema<IActionTaken>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  studentName: { type: String },
  warningLevel: { type: String },
  issuedDate: { type: Date },
  status: { type: String },

}, { timestamps: true });

ActionTakenSchema.index({ tenantId: 1 });

export default mongoose.models.ActionTaken || mongoose.model<IActionTaken>('ActionTaken', ActionTakenSchema);
