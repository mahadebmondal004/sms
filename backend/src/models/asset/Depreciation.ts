import mongoose, { Schema, Document } from 'mongoose';

export interface IDepreciation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  assetName?: any;
  deprPercentage?: any;
  currentValue?: any;
  depreciationType?: any;
  createdAt: Date;
  updatedAt: Date;
}

const DepreciationSchema = new Schema<IDepreciation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  assetName: { type: String },
  deprPercentage: { type: String },
  currentValue: { type: String },
  depreciationType: { type: String },

}, { timestamps: true });

DepreciationSchema.index({ tenantId: 1 });

export default mongoose.models.Depreciation || mongoose.model<IDepreciation>('Depreciation', DepreciationSchema);
