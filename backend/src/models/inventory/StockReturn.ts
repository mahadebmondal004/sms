import mongoose, { Schema, Document } from 'mongoose';

export interface IStockReturn extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  returnId?: any;
  itemName?: any;
  returnBy?: any;
  date?: any;
  reason?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockReturnSchema = new Schema<IStockReturn>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  returnId: { type: String },
  itemName: { type: String },
  returnBy: { type: String },
  date: { type: Date },
  reason: { type: String },
  status: { type: String },

}, { timestamps: true });

StockReturnSchema.index({ tenantId: 1 });

export default mongoose.models.StockReturn || mongoose.model<IStockReturn>('StockReturn', StockReturnSchema);
