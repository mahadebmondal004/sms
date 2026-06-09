import mongoose, { Document, Schema } from 'mongoose';

export interface ISiteMenu extends Document {
  name: string;
  placement: string; // e.g. header, footer
  items: Record<string, any>[];
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const SiteMenuSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    placement: { type: String, required: true },
    items: [{ type: Schema.Types.Mixed }],
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISiteMenu>('SiteMenu', SiteMenuSchema);
