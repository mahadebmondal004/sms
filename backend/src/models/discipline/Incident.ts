import mongoose, { Schema, Document } from 'mongoose';

export interface IIncident extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  title?: any;
  date?: any;
  nature?: any;
  severity?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const IncidentSchema = new Schema<IIncident>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  title: { type: String },
  date: { type: Date },
  nature: { type: String },
  severity: { type: String },
  status: { type: String },

}, { timestamps: true });

IncidentSchema.index({ tenantId: 1 });

export default mongoose.models.Incident || mongoose.model<IIncident>('Incident', IncidentSchema);
