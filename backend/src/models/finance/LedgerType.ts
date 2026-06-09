import mongoose, { Schema, Document } from 'mongoose';

export interface ILedgerType extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  typeName?: any;
  classification?: any;
  taxable?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const LedgerTypeSchema = new Schema<ILedgerType>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  typeName: { type: String },
  classification: { type: String },
  taxable: { type: String },
  status: { type: String },

}, { timestamps: true });

LedgerTypeSchema.index({ tenantId: 1 });

export default mongoose.models.LedgerType || mongoose.model<ILedgerType>('LedgerType', LedgerTypeSchema);
