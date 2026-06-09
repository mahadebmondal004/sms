import { Schema, model, Document, Types } from 'mongoose';

export interface ILeaveRequest extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  requesterId: Types.ObjectId; // User ID of student or employee
  requesterRole: 'student' | 'employee';
  leaveType: 'sick' | 'casual' | 'duty_leave' | 'maternity';
  startDate: Date;
  endDate: Date;
  isHalfDay: boolean;
  reason: string;
  approverId?: Types.ObjectId; // Staff member who approved or rejected
  status: 'pending' | 'approved' | 'rejected';
  approvalComments?: string;
  createdAt: Date;
  updatedAt: Date;
}

const LeaveRequestSchema = new Schema<ILeaveRequest>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  requesterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  requesterRole: { type: String, enum: ['student', 'employee'], required: true },
  leaveType: { type: String, enum: ['sick', 'casual', 'duty_leave', 'maternity'], required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isHalfDay: { type: Boolean, default: false },
  reason: { type: String, required: true },
  approverId: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  approvalComments: { type: String }
}, { timestamps: true });

export const LeaveRequest = model<ILeaveRequest>('LeaveRequest', LeaveRequestSchema);
