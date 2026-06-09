import mongoose, { Schema, Document } from 'mongoose';

export interface IIdCard extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  batch?: any;
  totalStudents?: any;
  printed?: any;
  pending?: any;
  createdAt: Date;
  updatedAt: Date;
}

const IdCardSchema = new Schema<IIdCard>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  totalStudents: { type: Number },
  printed: { type: String },
  pending: { type: String },

}, { timestamps: true });

IdCardSchema.index({ tenantId: 1 });

export default mongoose.models.IdCard || mongoose.model<IIdCard>('IdCard', IdCardSchema);
