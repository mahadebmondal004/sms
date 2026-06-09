import mongoose, { Schema, Document } from 'mongoose';

export interface IStoppage extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  stoppageName?: any;
  route?: any;
  pickupTime?: any;
  dropTime?: any;
  passengers?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StoppageSchema = new Schema<IStoppage>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  stoppageName: { type: String },
  route: { type: Schema.Types.ObjectId, ref: 'TransportRoute' },
  pickupTime: { type: Date },
  dropTime: { type: Date },
  passengers: { type: Number },

}, { timestamps: true });

StoppageSchema.index({ tenantId: 1 });

export default mongoose.models.Stoppage || mongoose.model<IStoppage>('Stoppage', StoppageSchema);
