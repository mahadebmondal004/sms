import mongoose, { Schema, Document } from 'mongoose';

export interface IVehicleIncharge extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  vehicle?: any;
  inchargeName?: any;
  role?: any;
  contact?: any;
  createdAt: Date;
  updatedAt: Date;
}

const VehicleInchargeSchema = new Schema<IVehicleIncharge>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  inchargeName: { type: String },
  role: { type: String },
  contact: { type: String },

}, { timestamps: true });

VehicleInchargeSchema.index({ tenantId: 1 });

export default mongoose.models.VehicleIncharge || mongoose.model<IVehicleIncharge>('VehicleIncharge', VehicleInchargeSchema);
