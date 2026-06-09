import mongoose, { Document, Schema } from 'mongoose';

export interface IRoom extends Document {
  floorId: mongoose.Types.ObjectId;
  name: string;
  capacity?: number;
  description?: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const RoomSchema: Schema = new Schema(
  {
    floorId: { type: Schema.Types.ObjectId, ref: 'Floor', required: true },
    name: { type: String, required: true },
    capacity: { type: Number, default: 0 },
    description: { type: String },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IRoom>('Room', RoomSchema);
