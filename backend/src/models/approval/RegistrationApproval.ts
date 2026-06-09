import mongoose, { Schema, Document } from 'mongoose';

export interface IRegistrationApproval extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  regId?: any;
  studentName?: any;
  appliedGrade?: any;
  parent?: any;
  date?: any;
  createdAt: Date;
  updatedAt: Date;
}

const RegistrationApprovalSchema = new Schema<IRegistrationApproval>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  regId: { type: String },
  studentName: { type: String },
  appliedGrade: { type: String },
  parent: { type: String },
  date: { type: Date },

}, { timestamps: true });

RegistrationApprovalSchema.index({ tenantId: 1 });

export default mongoose.models.RegistrationApproval || mongoose.model<IRegistrationApproval>('RegistrationApproval', RegistrationApprovalSchema);
