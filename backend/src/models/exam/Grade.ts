import mongoose, { Schema, Document } from 'mongoose';

export interface IGrade extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  grade?: any;
  range?: any;
  points?: any;
  remark?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const GradeSchema = new Schema<IGrade>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  grade: { type: Schema.Types.ObjectId, ref: 'Grade' },
  range: { type: String },
  points: { type: String },
  remark: { type: String },
  status: { type: String },

}, { timestamps: true });

GradeSchema.index({ tenantId: 1 });

export default mongoose.models.Grade || mongoose.model<IGrade>('Grade', GradeSchema);
