import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployeeAttendance extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  date?: any;
  department?: any;
  present?: any;
  absent?: any;
  late?: any;
  percentage?: any;
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeAttendanceSchema = new Schema<IEmployeeAttendance>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  date: { type: Date },
  department: { type: Schema.Types.ObjectId, ref: 'Department' },
  present: { type: String },
  absent: { type: String },
  late: { type: String },
  percentage: { type: String },

}, { timestamps: true });

EmployeeAttendanceSchema.index({ tenantId: 1 });

export default mongoose.models.EmployeeAttendance || mongoose.model<IEmployeeAttendance>('EmployeeAttendance', EmployeeAttendanceSchema);
