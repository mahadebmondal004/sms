import mongoose, { Schema, Document } from 'mongoose';

export interface IHostelRoom extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  roomNo?: any;
  block?: any;
  floor?: any;
  type?: any;
  capacity?: any;
  occupied?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const HostelRoomSchema = new Schema<IHostelRoom>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  roomNo: { type: String },
  block: { type: String },
  floor: { type: Schema.Types.ObjectId, ref: 'Floor' },
  type: { type: String },
  capacity: { type: Number },
  occupied: { type: String },
  status: { type: String },

}, { timestamps: true });

HostelRoomSchema.index({ tenantId: 1 });

export default mongoose.models.HostelRoom || mongoose.model<IHostelRoom>('HostelRoom', HostelRoomSchema);
