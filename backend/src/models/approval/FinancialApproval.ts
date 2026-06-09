import mongoose, { Schema, Document } from 'mongoose';

export interface IFinancialApproval extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  voucher?: any;
  type?: any;
  beneficiary?: any;
  amount?: any;
  reason?: any;
  createdAt: Date;
  updatedAt: Date;
}

const FinancialApprovalSchema = new Schema<IFinancialApproval>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  voucher: { type: String },
  type: { type: String },
  beneficiary: { type: String },
  amount: { type: Number },
  reason: { type: String },

}, { timestamps: true });

FinancialApprovalSchema.index({ tenantId: 1 });

export default mongoose.models.FinancialApproval || mongoose.model<IFinancialApproval>('FinancialApproval', FinancialApprovalSchema);
