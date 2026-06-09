import mongoose, { Schema, Document } from 'mongoose';

export interface IFeeAllocation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  batch?: any;
  feeStructure?: any;
  totalAmount?: any;
  allocated?: any;
  pending?: any;
  createdAt: Date;
  updatedAt: Date;
}

const FeeAllocationSchema = new Schema<IFeeAllocation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  feeStructure: { type: Schema.Types.ObjectId, ref: 'FeeStructure' },
  totalAmount: { type: Number },
  allocated: { type: String },
  pending: { type: String },

}, { timestamps: true });

FeeAllocationSchema.index({ tenantId: 1 });

export default mongoose.models.FeeAllocation || mongoose.model<IFeeAllocation>('FeeAllocation', FeeAllocationSchema);
