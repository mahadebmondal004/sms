import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployeeEditRequest extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  requestId?: any;
  employee?: any;
  fieldChanged?: any;
  requestedOn?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeEditRequestSchema = new Schema<IEmployeeEditRequest>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  requestId: { type: String },
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  fieldChanged: { type: String },
  requestedOn: { type: String },
  status: { type: String },

}, { timestamps: true });

EmployeeEditRequestSchema.index({ tenantId: 1 });

export default mongoose.models.EmployeeEditRequest || mongoose.model<IEmployeeEditRequest>('EmployeeEditRequest', EmployeeEditRequestSchema);
