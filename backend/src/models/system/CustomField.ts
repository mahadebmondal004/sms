import mongoose, { Document, Schema } from 'mongoose';

export interface ICustomField extends Document {
  name: string;
  form: string;
  type: string;
  config: Record<string, any>;
  meta: Record<string, any>;
  tenantId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const CustomFieldSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    form: { type: String, required: true },
    type: { type: String, required: true }, // e.g., 'text', 'select', 'date'
    config: { type: Schema.Types.Mixed, default: {} },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ICustomField>('CustomField', CustomFieldSchema);
