import mongoose, { Schema, Document } from 'mongoose';

export interface IObservation extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  observationName?: any;
  type?: any;
  maxScore?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ObservationSchema = new Schema<IObservation>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  observationName: { type: String },
  type: { type: String },
  maxScore: { type: String },
  status: { type: String },

}, { timestamps: true });

ObservationSchema.index({ tenantId: 1 });

export default mongoose.models.Observation || mongoose.model<IObservation>('Observation', ObservationSchema);
