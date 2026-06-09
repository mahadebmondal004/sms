import mongoose, { Schema, Document } from 'mongoose';

export interface IAdmitCard extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  schedule?: any;
  batch?: any;
  totalStudents?: any;
  generated?: any;
  printed?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const AdmitCardSchema = new Schema<IAdmitCard>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  schedule: { type: Schema.Types.ObjectId, ref: 'Schedule' },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  totalStudents: { type: Number },
  generated: { type: String },
  printed: { type: String },
  status: { type: String },

}, { timestamps: true });

AdmitCardSchema.index({ tenantId: 1 });

export default mongoose.models.AdmitCard || mongoose.model<IAdmitCard>('AdmitCard', AdmitCardSchema);
