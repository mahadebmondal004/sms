import { Schema, model, Document, Types } from 'mongoose';

export interface IBlogPost extends Document {
  tenantId: Types.ObjectId;
  title: string;
  slug: string;
  content: string;
  coverImage?: string;
  authorId: Types.ObjectId; // References User
  category: string; // e.g. Academic, Science, Art
  tags?: string[];
  status: 'draft' | 'published';
  comments: Array<{
    userId?: Types.ObjectId; // References User if logged in
    userName: string;
    commentText: string;
    date: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const BlogPostSchema = new Schema<IBlogPost>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  title: { type: String, required: true },
  slug: { type: String, required: true },
  content: { type: String, required: true },
  coverImage: { type: String },
  authorId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  category: { type: String, required: true },
  tags: [{ type: String }],
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  comments: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    userName: { type: String, required: true },
    commentText: { type: String, required: true },
    date: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// Ensure unique slug per tenant
BlogPostSchema.index({ tenantId: 1, slug: 1 }, { unique: true });

export const BlogPost = model<IBlogPost>('BlogPost', BlogPostSchema);
