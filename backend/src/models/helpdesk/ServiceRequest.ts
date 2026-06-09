import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceRequest extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  requestId?: any;
  studentName?: any;
  service?: any;
  requestType?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceRequestSchema = new Schema<IServiceRequest>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  requestId: { type: String },
  studentName: { type: String },
  service: { type: String },
  requestType: { type: String },
  status: { type: String },

}, { timestamps: true });

ServiceRequestSchema.index({ tenantId: 1 });

export default mongoose.models.ServiceRequest || mongoose.model<IServiceRequest>('ServiceRequest', ServiceRequestSchema);
