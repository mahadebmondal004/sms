import mongoose, { Schema, Document } from 'mongoose';

export interface IAssetTransfer extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  transferId?: any;
  asset?: any;
  fromLocation?: any;
  toLocation?: any;
  date?: any;
  createdAt: Date;
  updatedAt: Date;
}

const AssetTransferSchema = new Schema<IAssetTransfer>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  transferId: { type: Schema.Types.ObjectId, ref: 'Transfer' },
  asset: { type: String },
  fromLocation: { type: String },
  toLocation: { type: String },
  date: { type: Date },

}, { timestamps: true });

AssetTransferSchema.index({ tenantId: 1 });

export default mongoose.models.AssetTransfer || mongoose.model<IAssetTransfer>('AssetTransfer', AssetTransferSchema);
