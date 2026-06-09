import mongoose, { Schema, Document } from 'mongoose';

export interface IStockCategory extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  categoryId?: any;
  categoryName?: any;
  description?: any;
  totalItems?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockCategorySchema = new Schema<IStockCategory>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  categoryId: { type: String },
  categoryName: { type: String },
  description: { type: String },
  totalItems: { type: String },
  status: { type: String },

}, { timestamps: true });

StockCategorySchema.index({ tenantId: 1 });

export default mongoose.models.StockCategory || mongoose.model<IStockCategory>('StockCategory', StockCategorySchema);
