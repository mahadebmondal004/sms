import mongoose, { Schema, Document } from 'mongoose';

export interface IDesignation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  designationName?: any;
  department?: any;
  payGrade?: any;
  employees?: any;
  createdAt: Date;
  updatedAt: Date;
}

const DesignationSchema = new Schema<IDesignation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  designationName: { type: String },
  department: { type: Schema.Types.ObjectId, ref: 'Department' },
  payGrade: { type: String },
  employees: { type: String },

}, { timestamps: true });

DesignationSchema.index({ tenantId: 1 });

export default mongoose.models.Designation || mongoose.model<IDesignation>('Designation', DesignationSchema);
