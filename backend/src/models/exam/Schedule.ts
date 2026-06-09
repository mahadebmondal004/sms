import mongoose, { Schema, Document } from 'mongoose';

export interface ISchedule extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  scheduleId?: any;
  exam?: any;
  course?: any;
  dateRange?: any;
  admitCard?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ScheduleSchema = new Schema<ISchedule>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  scheduleId: { type: Schema.Types.ObjectId, ref: 'Schedule' },
  exam: { type: Schema.Types.ObjectId, ref: 'Exam' },
  course: { type: Schema.Types.ObjectId, ref: 'Course' },
  dateRange: { type: Date },
  admitCard: { type: Schema.Types.ObjectId, ref: 'AdmitCard' },
  status: { type: String },

}, { timestamps: true });

ScheduleSchema.index({ tenantId: 1 });

export default mongoose.models.Schedule || mongoose.model<ISchedule>('Schedule', ScheduleSchema);
