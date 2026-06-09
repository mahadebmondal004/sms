import mongoose, { Schema, Document } from 'mongoose';

export interface IFeeConcession extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  concessionName?: any;
  discountPercent?: any;
  maxAmount?: any;
  eligibleCriteria?: any;
  createdAt: Date;
  updatedAt: Date;
}

const FeeConcessionSchema = new Schema<IFeeConcession>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  concessionName: { type: String },
  discountPercent: { type: String },
  maxAmount: { type: Number },
  eligibleCriteria: { type: String },

}, { timestamps: true });

FeeConcessionSchema.index({ tenantId: 1 });

export default mongoose.models.FeeConcession || mongoose.model<IFeeConcession>('FeeConcession', FeeConcessionSchema);
