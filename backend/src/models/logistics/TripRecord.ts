import mongoose, { Schema, Document } from 'mongoose';

export interface ITripRecord extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  tripId?: any;
  vehicle?: any;
  date?: any;
  route?: any;
  startKm?: any;
  endKm?: any;
  distance?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TripRecordSchema = new Schema<ITripRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  tripId: { type: Schema.Types.ObjectId, ref: 'Trip' },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  date: { type: Date },
  route: { type: Schema.Types.ObjectId, ref: 'TransportRoute' },
  startKm: { type: String },
  endKm: { type: String },
  distance: { type: String },

}, { timestamps: true });

TripRecordSchema.index({ tenantId: 1 });

export default mongoose.models.TripRecord || mongoose.model<ITripRecord>('TripRecord', TripRecordSchema);
