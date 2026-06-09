import mongoose, { Document, Schema } from 'mongoose';

export interface IFloor extends Document {
  blockId: mongoose.Types.ObjectId;
  name: string;
  description?: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const FloorSchema: Schema = new Schema(
  {
    blockId: { type: Schema.Types.ObjectId, ref: 'BuildingBlock', required: true },
    name: { type: String, required: true },
    description: { type: String },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IFloor>('Floor', FloorSchema);
