import mongoose, { Schema, Document } from 'mongoose';

export interface IMaintenanceLog extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  logId?: any;
  asset?: any;
  maintenanceType?: any;
  cost?: any;
  nextDue?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MaintenanceLogSchema = new Schema<IMaintenanceLog>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  logId: { type: String },
  asset: { type: String },
  maintenanceType: { type: String },
  cost: { type: Number },
  nextDue: { type: String },

}, { timestamps: true });

MaintenanceLogSchema.index({ tenantId: 1 });

export default mongoose.models.MaintenanceLog || mongoose.model<IMaintenanceLog>('MaintenanceLog', MaintenanceLogSchema);
