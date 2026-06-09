import mongoose, { Schema, Document } from 'mongoose';

export interface IAttendance extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  date?: any;
  batch?: any;
  present?: any;
  absent?: any;
  leave?: any;
  percentage?: any;
  createdAt: Date;
  updatedAt: Date;
}

const AttendanceSchema = new Schema<IAttendance>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  date: { type: Date },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  present: { type: String },
  absent: { type: String },
  leave: { type: String },
  percentage: { type: String },

}, { timestamps: true });

AttendanceSchema.index({ tenantId: 1 });

export default mongoose.models.Attendance || mongoose.model<IAttendance>('Attendance', AttendanceSchema);
