import mongoose, { Schema, Document } from 'mongoose';

export interface IFeeHead extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  feeHeadName?: any;
  type?: any;
  taxable?: any;
  amount?: any;
  createdAt: Date;
  updatedAt: Date;
}

const FeeHeadSchema = new Schema<IFeeHead>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  feeHeadName: { type: Number },
  type: { type: String },
  taxable: { type: String },
  amount: { type: Number },

}, { timestamps: true });

FeeHeadSchema.index({ tenantId: 1 });

export default mongoose.models.FeeHead || mongoose.model<IFeeHead>('FeeHead', FeeHeadSchema);
