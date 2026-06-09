import mongoose, { Schema, Document } from 'mongoose';

export interface IMediaLibrary extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  videoId?: any;
  title?: any;
  subject?: any;
  duration?: any;
  views?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MediaLibrarySchema = new Schema<IMediaLibrary>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  videoId: { type: String },
  title: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  duration: { type: String },
  views: { type: String },
  status: { type: String },

}, { timestamps: true });

MediaLibrarySchema.index({ tenantId: 1 });

export default mongoose.models.MediaLibrary || mongoose.model<IMediaLibrary>('MediaLibrary', MediaLibrarySchema);
