import mongoose, { Document, Schema } from 'mongoose';

export interface IConfig extends Document {
  name: string;
  value: any;
  category: string;
  is_public: boolean;
  tenantId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ConfigSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    value: { type: Schema.Types.Mixed }, // Can be string, number, boolean, array, object
    category: { type: String, default: 'general' },
    is_public: { type: Boolean, default: false },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', index: true },
  },
  {
    timestamps: true,
  }
);

// A config key should be unique per tenant (or globally if tenantId is null)
ConfigSchema.index({ name: 1, tenantId: 1 }, { unique: true });

export default mongoose.model<IConfig>('Config', ConfigSchema);
