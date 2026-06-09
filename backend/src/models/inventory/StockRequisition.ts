import mongoose, { Schema, Document } from 'mongoose';

export interface IStockRequisition extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  reqId?: any;
  requestedBy?: any;
  department?: any;
  date?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StockRequisitionSchema = new Schema<IStockRequisition>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  reqId: { type: String },
  requestedBy: { type: String },
  department: { type: Schema.Types.ObjectId, ref: 'Department' },
  date: { type: Date },
  status: { type: String },

}, { timestamps: true });

StockRequisitionSchema.index({ tenantId: 1 });

export default mongoose.models.StockRequisition || mongoose.model<IStockRequisition>('StockRequisition', StockRequisitionSchema);
