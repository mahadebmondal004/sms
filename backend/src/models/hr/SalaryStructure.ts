import mongoose, { Schema, Document } from 'mongoose';

export interface ISalaryStructure extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  structureName?: any;
  designation?: any;
  basicSalary?: any;
  allowances?: any;
  total?: any;
  createdAt: Date;
  updatedAt: Date;
}

const SalaryStructureSchema = new Schema<ISalaryStructure>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  structureName: { type: String },
  designation: { type: Schema.Types.ObjectId, ref: 'Designation' },
  basicSalary: { type: String },
  allowances: { type: String },
  total: { type: String },

}, { timestamps: true });

SalaryStructureSchema.index({ tenantId: 1 });

export default mongoose.models.SalaryStructure || mongoose.model<ISalaryStructure>('SalaryStructure', SalaryStructureSchema);
