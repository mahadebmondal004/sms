import mongoose, { Schema, Document } from 'mongoose';

export interface IRequisitionApproval extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  reqId?: any;
  department?: any;
  itemsRequested?: any;
  value?: any;
  date?: any;
  createdAt: Date;
  updatedAt: Date;
}

const RequisitionApprovalSchema = new Schema<IRequisitionApproval>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  reqId: { type: String },
  department: { type: Schema.Types.ObjectId, ref: 'Department' },
  itemsRequested: { type: String },
  value: { type: String },
  date: { type: Date },

}, { timestamps: true });

RequisitionApprovalSchema.index({ tenantId: 1 });

export default mongoose.models.RequisitionApproval || mongoose.model<IRequisitionApproval>('RequisitionApproval', RequisitionApprovalSchema);
