import { Schema, model, Document, Types } from 'mongoose';

export interface IStockRequisition extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  requisitionNumber: string;
  itemId: Types.ObjectId; // References StockItem
  requestedBy: Types.ObjectId; // User ID of employee requesting asset
  quantityRequested: number;
  purpose?: string;
  approverId?: Types.ObjectId; // User ID of Admin approving the request
  status: 'pending' | 'approved' | 'rejected' | 'issued';
  approvalComments?: string;
  createdAt: Date;
  updatedAt: Date;
}

const StockRequisitionSchema = new Schema<IStockRequisition>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  requisitionNumber: { type: String, required: true },
  itemId: { type: Schema.Types.ObjectId, ref: 'StockItem', required: true },
  requestedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  quantityRequested: { type: Number, required: true },
  purpose: { type: String },
  approverId: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'issued'], default: 'pending' },
  approvalComments: { type: String }
}, { timestamps: true });

// Ensure unique requisition number per branch
StockRequisitionSchema.index({ tenantId: 1, branchId: 1, requisitionNumber: 1 }, { unique: true });

export const StockRequisition = model<IStockRequisition>('StockRequisition', StockRequisitionSchema);
