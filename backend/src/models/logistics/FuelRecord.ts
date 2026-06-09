import mongoose, { Schema, Document } from 'mongoose';

export interface IFuelRecord extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  recordId?: any;
  vehicle?: any;
  date?: any;
  litres?: any;
  cost?: any;
  odometer?: any;
  createdAt: Date;
  updatedAt: Date;
}

const FuelRecordSchema = new Schema<IFuelRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  recordId: { type: String },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  date: { type: Date },
  litres: { type: String },
  cost: { type: Number },
  odometer: { type: String },

}, { timestamps: true });

FuelRecordSchema.index({ tenantId: 1 });

export default mongoose.models.FuelRecord || mongoose.model<IFuelRecord>('FuelRecord', FuelRecordSchema);
