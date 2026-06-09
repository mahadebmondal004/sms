import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceAllocation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  allocId?: any;
  studentName?: any;
  service?: any;
  provider?: any;
  validTill?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceAllocationSchema = new Schema<IServiceAllocation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  allocId: { type: String },
  studentName: { type: String },
  service: { type: String },
  provider: { type: String },
  validTill: { type: String },

}, { timestamps: true });

ServiceAllocationSchema.index({ tenantId: 1 });

export default mongoose.models.ServiceAllocation || mongoose.model<IServiceAllocation>('ServiceAllocation', ServiceAllocationSchema);
