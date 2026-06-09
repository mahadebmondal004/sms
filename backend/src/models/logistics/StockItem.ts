import { Schema, model, Document, Types } from 'mongoose';

export interface IStockItem extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  name: string; // e.g. "Whiteboard Marker", "A4 Printing Paper"
  itemCode: string;
  category: string; // Stationery, Classroom Asset, Laboratory Equipment
  quantityInStock: number;
  minimumQuantityWarning: number;
  unitOfMeasure: string; // e.g. Pieces, Boxes, Reams
  status: 'active' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

const StockItemSchema = new Schema<IStockItem>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  name: { type: String, required: true },
  itemCode: { type: String, required: true },
  category: { type: String, required: true },
  quantityInStock: { type: Number, default: 0 },
  minimumQuantityWarning: { type: Number, default: 5 },
  unitOfMeasure: { type: String, required: true },
  status: { type: String, enum: ['active', 'archived'], default: 'active' }
}, { timestamps: true });

// Ensure unique item code per branch
StockItemSchema.index({ tenantId: 1, branchId: 1, itemCode: 1 }, { unique: true });

export const StockItem = model<IStockItem>('StockItem', StockItemSchema);
