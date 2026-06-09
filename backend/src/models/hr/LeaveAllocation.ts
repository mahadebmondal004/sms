import mongoose, { Schema, Document } from 'mongoose';

export interface ILeaveAllocation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  allocId?: any;
  employee?: any;
  leaveType?: any;
  allocated?: any;
  used?: any;
  balance?: any;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveAllocationSchema = new Schema<ILeaveAllocation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  allocId: { type: String },
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  leaveType: { type: Schema.Types.ObjectId, ref: 'LeaveType' },
  allocated: { type: String },
  used: { type: String },
  balance: { type: String },

}, { timestamps: true });

LeaveAllocationSchema.index({ tenantId: 1 });

export default mongoose.models.LeaveAllocation || mongoose.model<ILeaveAllocation>('LeaveAllocation', LeaveAllocationSchema);
