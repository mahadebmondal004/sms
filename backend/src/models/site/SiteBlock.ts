import mongoose, { Document, Schema } from 'mongoose';

export interface ISiteBlock extends Document {
  name: string;
  alias: string;
  content: string;
  isPublished: boolean;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const SiteBlockSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    alias: { type: String, required: true, unique: true },
    content: { type: String },
    isPublished: { type: Boolean, default: false },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISiteBlock>('SiteBlock', SiteBlockSchema);
