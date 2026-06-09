import mongoose, { Schema, Document } from 'mongoose';

export interface IStockItem extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  itemCode?: any;
  foodItem?: any;
  stockQty?: any;
  minRequired?: any;
  supplier?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockItemSchema = new Schema<IStockItem>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  itemCode: { type: String },
  foodItem: { type: String },
  stockQty: { type: String },
  minRequired: { type: String },
  supplier: { type: String },

}, { timestamps: true });

StockItemSchema.index({ tenantId: 1 });

export default mongoose.models.StockItem || mongoose.model<IStockItem>('StockItem', StockItemSchema);
