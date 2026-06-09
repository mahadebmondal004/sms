import mongoose, { Document, Schema } from 'mongoose';

export interface ISitePage extends Document {
  title: string;
  slug: string;
  content: string;
  isPublished: boolean;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const SitePageSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true },
    content: { type: String },
    isPublished: { type: Boolean, default: false },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISitePage>('SitePage', SitePageSchema);
