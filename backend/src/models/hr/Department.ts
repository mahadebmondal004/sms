import mongoose, { Schema, Document } from 'mongoose';

export interface IDepartment extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  departmentName?: any;
  hod?: any;
  employeeCount?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const DepartmentSchema = new Schema<IDepartment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  departmentName: { type: String },
  hod: { type: Schema.Types.ObjectId, ref: 'User' },
  employeeCount: { type: String },
  status: { type: String },

}, { timestamps: true });

DepartmentSchema.index({ tenantId: 1 });

export default mongoose.models.Department || mongoose.model<IDepartment>('Department', DepartmentSchema);
