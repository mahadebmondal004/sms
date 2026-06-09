import mongoose, { Schema, Document } from 'mongoose';

export interface IClassTiming extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  timingName?: any;
  start?: any;
  end?: any;
  duration?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ClassTimingSchema = new Schema<IClassTiming>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  timingName: { type: String },
  start: { type: String },
  end: { type: String },
  duration: { type: String },

}, { timestamps: true });

ClassTimingSchema.index({ tenantId: 1 });

export default mongoose.models.ClassTiming || mongoose.model<IClassTiming>('ClassTiming', ClassTimingSchema);
