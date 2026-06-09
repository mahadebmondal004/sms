import { Schema, model, Document, Types } from 'mongoose';

export interface IPayroll extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  employeeId: Types.ObjectId; // References Employee model
  month: number; // 1-12
  year: number;
  basicSalary: number;
  allowances: Array<{
    name: string; // e.g. HRA, DA, Medical
    amount: number;
  }>;
  deductions: Array<{
    name: string; // e.g. EPF, Professional Tax, TDS
    amount: number;
  }>;
  netSalary: number;
  status: 'draft' | 'processed' | 'paid';
  paymentDate?: Date;
  bankClearanceRef?: string;
  processedBy: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const PayrollSchema = new Schema<IPayroll>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  employeeId: { type: Schema.Types.ObjectId, ref: 'Employee', required: true },
  month: { type: Number, required: true },
  year: { type: Number, required: true },
  basicSalary: { type: Number, required: true },
  allowances: [{
    name: { type: String, required: true },
    amount: { type: Number, required: true }
  }],
  deductions: [{
    name: { type: String, required: true },
    amount: { type: Number, required: true }
  }],
  netSalary: { type: Number, required: true },
  status: { type: String, enum: ['draft', 'processed', 'paid'], default: 'draft' },
  paymentDate: { type: Date },
  bankClearanceRef: { type: String },
  processedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, { timestamps: true });

// Ensure unique payroll entry per employee per month/year
PayrollSchema.index({ tenantId: 1, branchId: 1, employeeId: 1, month: 1, year: 1 }, { unique: true });

export const Payroll = model<IPayroll>('Payroll', PayrollSchema);
