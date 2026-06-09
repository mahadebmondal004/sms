import mongoose, { Schema, Document } from 'mongoose';

export interface IDownload extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const DownloadSchema = new Schema<IDownload>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

DownloadSchema.index({ tenantId: 1 });

export default mongoose.models.Download || mongoose.model<IDownload>('Download', DownloadSchema);
