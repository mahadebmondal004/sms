import mongoose, { Schema, Document } from 'mongoose';

export interface IRoomAllocation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  allocId?: any;
  studentName?: any;
  block?: any;
  roomNo?: any;
  bedNo?: any;
  checkIn?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const RoomAllocationSchema = new Schema<IRoomAllocation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  allocId: { type: String },
  studentName: { type: String },
  block: { type: String },
  roomNo: { type: String },
  bedNo: { type: String },
  checkIn: { type: String },
  status: { type: String },

}, { timestamps: true });

RoomAllocationSchema.index({ tenantId: 1 });

export default mongoose.models.RoomAllocation || mongoose.model<IRoomAllocation>('RoomAllocation', RoomAllocationSchema);
