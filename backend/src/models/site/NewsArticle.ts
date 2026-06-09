import { Schema, model, Document, Types } from 'mongoose';

export interface INewsArticle extends Document {
  tenantId: Types.ObjectId;
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage?: string;
  isAnnouncement: boolean; // Pinned on public board if true
  status: 'draft' | 'published';
  createdAt: Date;
  updatedAt: Date;
}

const NewsArticleSchema = new Schema<INewsArticle>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  summary: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: { type: String },
  isAnnouncement: { type: Boolean, default: false },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' }
}, { timestamps: true });

// Ensure unique slug per tenant
NewsArticleSchema.index({ tenantId: 1, slug: 1 }, { unique: true });

export const NewsArticle = model<INewsArticle>('NewsArticle', NewsArticleSchema);
