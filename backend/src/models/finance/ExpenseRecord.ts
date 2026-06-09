import mongoose, { Schema, Document } from 'mongoose';

export interface IExpenseRecord extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  expenseId?: any;
  vehicle?: any;
  expenseType?: any;
  date?: any;
  amount?: any;
  vendor?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ExpenseRecordSchema = new Schema<IExpenseRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  expenseId: { type: String },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  expenseType: { type: String },
  date: { type: Date },
  amount: { type: Number },
  vendor: { type: Schema.Types.ObjectId, ref: 'Vendor' },

}, { timestamps: true });

ExpenseRecordSchema.index({ tenantId: 1 });

export default mongoose.models.ExpenseRecord || mongoose.model<IExpenseRecord>('ExpenseRecord', ExpenseRecordSchema);
