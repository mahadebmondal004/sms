import mongoose, { Schema, Document } from 'mongoose';

export interface IServiceRecord extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  serviceId?: any;
  vehicle?: any;
  serviceType?: any;
  date?: any;
  cost?: any;
  nextDue?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceRecordSchema = new Schema<IServiceRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  serviceId: { type: String },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  serviceType: { type: String },
  date: { type: Date },
  cost: { type: Number },
  nextDue: { type: String },

}, { timestamps: true });

ServiceRecordSchema.index({ tenantId: 1 });

export default mongoose.models.ServiceRecord || mongoose.model<IServiceRecord>('ServiceRecord', ServiceRecordSchema);
