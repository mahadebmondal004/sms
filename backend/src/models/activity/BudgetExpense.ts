import mongoose, { Schema, Document } from 'mongoose';

export interface IBudgetExpense extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  tripDestination?: any;
  budgetAllocated?: any;
  feePerStudent?: any;
  totalCollection?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const BudgetExpenseSchema = new Schema<IBudgetExpense>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  tripDestination: { type: String },
  budgetAllocated: { type: String },
  feePerStudent: { type: Number },
  totalCollection: { type: String },
  status: { type: String },

}, { timestamps: true });

BudgetExpenseSchema.index({ tenantId: 1 });

export default mongoose.models.BudgetExpense || mongoose.model<IBudgetExpense>('BudgetExpense', BudgetExpenseSchema);
