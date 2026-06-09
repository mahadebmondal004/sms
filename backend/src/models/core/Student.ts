import mongoose, { Schema, Document } from 'mongoose';

export interface IStudent extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  admissionNumber?: any;
  firstName?: any;
  batchId?: any;
  guardian?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  admissionNumber: { type: String },
  firstName: { type: String },
  batchId: { type: Schema.Types.ObjectId, ref: 'Batch' },
  guardian: { type: String },
  status: { type: String },

}, { timestamps: true });

StudentSchema.index({ tenantId: 1 });

export default mongoose.models.Student || mongoose.model<IStudent>('Student', StudentSchema);
