import mongoose, { Schema, Document } from 'mongoose';

export interface ILeaveType extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  leaveType?: any;
  paidUnpaid?: any;
  annualQuota?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveTypeSchema = new Schema<ILeaveType>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  leaveType: { type: Schema.Types.ObjectId, ref: 'LeaveType' },
  paidUnpaid: { type: String },
  annualQuota: { type: String },
  status: { type: String },

}, { timestamps: true });

LeaveTypeSchema.index({ tenantId: 1 });

export default mongoose.models.LeaveType || mongoose.model<ILeaveType>('LeaveType', LeaveTypeSchema);
