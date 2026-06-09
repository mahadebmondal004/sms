import mongoose, { Schema, Document } from 'mongoose';

export interface IStockAdjustment extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  adjId?: any;
  itemName?: any;
  type?: any;
  quantity?: any;
  date?: any;
  reason?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockAdjustmentSchema = new Schema<IStockAdjustment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  adjId: { type: String },
  itemName: { type: String },
  type: { type: String },
  quantity: { type: String },
  date: { type: Date },
  reason: { type: String },

}, { timestamps: true });

StockAdjustmentSchema.index({ tenantId: 1 });

export default mongoose.models.StockAdjustment || mongoose.model<IStockAdjustment>('StockAdjustment', StockAdjustmentSchema);
