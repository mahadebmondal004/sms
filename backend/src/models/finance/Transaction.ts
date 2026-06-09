import { Schema, model, Document, Types } from 'mongoose';

export interface ITransaction extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  voucherNumber: string;
  type: 'credit' | 'debit';
  category: string; // e.g. "Tuition Fee Collection", "Office Supplies Purchase"
  amount: number;
  paymentMethod: 'cash' | 'check' | 'gateway' | 'bank_transfer' | 'qr_code';
  referenceDetails?: string; // check details, transaction hash, check date
  description?: string;
  date: Date;
  cashierId: Types.ObjectId; // User ID of employee doing the transaction
  dayClosureId?: Types.ObjectId; // References locked DayClosure if processed
  createdAt: Date;
  updatedAt: Date;
}

const TransactionSchema = new Schema<ITransaction>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  voucherNumber: { type: String, required: true },
  type: { type: String, enum: ['credit', 'debit'], required: true },
  category: { type: String, required: true },
  amount: { type: Number, required: true },
  paymentMethod: { type: String, enum: ['cash', 'check', 'gateway', 'bank_transfer', 'qr_code'], required: true },
  referenceDetails: { type: String },
  description: { type: String },
  date: { type: Date, default: Date.now },
  cashierId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  dayClosureId: { type: Schema.Types.ObjectId, ref: 'DayClosure' }
}, { timestamps: true });

// Ensure unique voucher number inside each campus branch
TransactionSchema.index({ tenantId: 1, branchId: 1, voucherNumber: 1 }, { unique: true });

export const Transaction = model<ITransaction>('Transaction', TransactionSchema);
