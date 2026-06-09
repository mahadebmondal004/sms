import mongoose, { Schema, Document } from 'mongoose';

export interface IHostelFloor extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  floorId?: any;
  block?: any;
  floorName?: any;
  rooms?: any;
  occupied?: any;
  vacant?: any;
  createdAt: Date;
  updatedAt: Date;
}

const HostelFloorSchema = new Schema<IHostelFloor>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  floorId: { type: Schema.Types.ObjectId, ref: 'Floor' },
  block: { type: String },
  floorName: { type: String },
  rooms: { type: String },
  occupied: { type: String },
  vacant: { type: String },

}, { timestamps: true });

HostelFloorSchema.index({ tenantId: 1 });

export default mongoose.models.HostelFloor || mongoose.model<IHostelFloor>('HostelFloor', HostelFloorSchema);
