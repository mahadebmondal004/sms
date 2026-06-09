import mongoose, { Schema, Document } from 'mongoose';

export interface ITimesheet extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  sheetId?: any;
  studentName?: any;
  activity?: any;
  duration?: any;
  date?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TimesheetSchema = new Schema<ITimesheet>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  sheetId: { type: String },
  studentName: { type: String },
  activity: { type: String },
  duration: { type: String },
  date: { type: Date },
  status: { type: String },

}, { timestamps: true });

TimesheetSchema.index({ tenantId: 1 });

export default mongoose.models.Timesheet || mongoose.model<ITimesheet>('Timesheet', TimesheetSchema);
