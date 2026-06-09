import mongoose, { Schema, Document } from 'mongoose';

export interface IReceipt extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  receiptNo?: any;
  studentName?: any;
  amount?: any;
  feeType?: any;
  mode?: any;
  date?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ReceiptSchema = new Schema<IReceipt>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  receiptNo: { type: String },
  studentName: { type: String },
  amount: { type: Number },
  feeType: { type: Number },
  mode: { type: String },
  date: { type: Date },

}, { timestamps: true });

ReceiptSchema.index({ tenantId: 1 });

export default mongoose.models.Receipt || mongoose.model<IReceipt>('Receipt', ReceiptSchema);
