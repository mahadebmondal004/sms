import mongoose, { Document, Schema } from 'mongoose';

export interface IBuildingBlock extends Document {
  name: string;
  description?: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const BuildingBlockSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    description: { type: String },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IBuildingBlock>('BuildingBlock', BuildingBlockSchema);
