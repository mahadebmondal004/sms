import mongoose, { Schema, Document } from 'mongoose';

export interface ILedger extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  ledgerCode?: any;
  ledgerName?: any;
  type?: any;
  openingBalance?: any;
  currentBalance?: any;
  createdAt: Date;
  updatedAt: Date;
}

const LedgerSchema = new Schema<ILedger>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  ledgerCode: { type: String },
  ledgerName: { type: String },
  type: { type: String },
  openingBalance: { type: String },
  currentBalance: { type: String },

}, { timestamps: true });

LedgerSchema.index({ tenantId: 1 });

export default mongoose.models.Ledger || mongoose.model<ILedger>('Ledger', LedgerSchema);
