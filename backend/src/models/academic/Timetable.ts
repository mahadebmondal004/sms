import mongoose, { Schema, Document } from 'mongoose';

export interface ITimetable extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  timetableName?: any;
  batch?: any;
  effectiveFrom?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TimetableSchema = new Schema<ITimetable>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  timetableName: { type: Date },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  effectiveFrom: { type: String },
  status: { type: String },

}, { timestamps: true });

TimetableSchema.index({ tenantId: 1 });

export default mongoose.models.Timetable || mongoose.model<ITimetable>('Timetable', TimetableSchema);
