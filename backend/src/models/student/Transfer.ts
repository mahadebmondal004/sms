import mongoose, { Schema, Document } from 'mongoose';

export interface ITransfer extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  tcId?: any;
  studentName?: any;
  fromBranch?: any;
  toBranch?: any;
  date?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TransferSchema = new Schema<ITransfer>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  tcId: { type: String },
  studentName: { type: String },
  fromBranch: { type: String },
  toBranch: { type: String },
  date: { type: Date },
  status: { type: String },

}, { timestamps: true });

TransferSchema.index({ tenantId: 1 });

export default mongoose.models.Transfer || mongoose.model<ITransfer>('Transfer', TransferSchema);
