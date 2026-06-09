import mongoose, { Schema, Document } from 'mongoose';

export interface IEmployeeDocument extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  docId?: any;
  employee?: any;
  documentType?: any;
  uploaded?: any;
  verified?: any;
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeDocumentSchema = new Schema<IEmployeeDocument>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  docId: { type: String },
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  documentType: { type: String },
  uploaded: { type: String },
  verified: { type: String },

}, { timestamps: true });

EmployeeDocumentSchema.index({ tenantId: 1 });

export default mongoose.models.EmployeeDocument || mongoose.model<IEmployeeDocument>('EmployeeDocument', EmployeeDocumentSchema);
