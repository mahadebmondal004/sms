import mongoose, { Schema, Document } from 'mongoose';

export interface IStockPurchase extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  poNumber?: any;
  vendor?: any;
  date?: any;
  totalAmount?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockPurchaseSchema = new Schema<IStockPurchase>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  poNumber: { type: String },
  vendor: { type: Schema.Types.ObjectId, ref: 'Vendor' },
  date: { type: Date },
  totalAmount: { type: Number },
  status: { type: String },

}, { timestamps: true });

StockPurchaseSchema.index({ tenantId: 1 });

export default mongoose.models.StockPurchase || mongoose.model<IStockPurchase>('StockPurchase', StockPurchaseSchema);
