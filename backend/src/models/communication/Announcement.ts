import mongoose, { Schema, Document } from 'mongoose';

export interface IAnnouncement extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  title?: any;
  targetAudience?: any;
  publishedOn?: any;
  pinned?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const AnnouncementSchema = new Schema<IAnnouncement>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  title: { type: String },
  targetAudience: { type: String },
  publishedOn: { type: String },
  pinned: { type: String },
  status: { type: String },

}, { timestamps: true });

AnnouncementSchema.index({ tenantId: 1 });

export default mongoose.models.Announcement || mongoose.model<IAnnouncement>('Announcement', AnnouncementSchema);
