import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkShift extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  shiftName?: any;
  startTime?: any;
  endTime?: any;
  breakTime?: any;
  days?: any;
  createdAt: Date;
  updatedAt: Date;
}

const WorkShiftSchema = new Schema<IWorkShift>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  shiftName: { type: String },
  startTime: { type: Date },
  endTime: { type: Date },
  breakTime: { type: Date },
  days: { type: String },

}, { timestamps: true });

WorkShiftSchema.index({ tenantId: 1 });

export default mongoose.models.WorkShift || mongoose.model<IWorkShift>('WorkShift', WorkShiftSchema);
