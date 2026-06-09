import mongoose, { Schema, Document } from 'mongoose';

export interface IRollNumber extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  batch?: any;
  totalStudents?: any;
  assigned?: any;
  pending?: any;
  createdAt: Date;
  updatedAt: Date;
}

const RollNumberSchema = new Schema<IRollNumber>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  totalStudents: { type: Number },
  assigned: { type: String },
  pending: { type: String },

}, { timestamps: true });

RollNumberSchema.index({ tenantId: 1 });

export default mongoose.models.RollNumber || mongoose.model<IRollNumber>('RollNumber', RollNumberSchema);
