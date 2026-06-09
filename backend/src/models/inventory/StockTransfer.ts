import mongoose, { Schema, Document } from 'mongoose';

export interface IStockTransfer extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  transferId?: any;
  itemName?: any;
  fromDept?: any;
  toDept?: any;
  date?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockTransferSchema = new Schema<IStockTransfer>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  transferId: { type: Schema.Types.ObjectId, ref: 'Transfer' },
  itemName: { type: String },
  fromDept: { type: String },
  toDept: { type: String },
  date: { type: Date },
  status: { type: String },

}, { timestamps: true });

StockTransferSchema.index({ tenantId: 1 });

export default mongoose.models.StockTransfer || mongoose.model<IStockTransfer>('StockTransfer', StockTransferSchema);
