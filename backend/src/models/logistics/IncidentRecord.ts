import mongoose, { Schema, Document } from 'mongoose';

export interface IIncidentRecord extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  caseId?: any;
  vehicle?: any;
  incidentType?: any;
  date?: any;
  location?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const IncidentRecordSchema = new Schema<IIncidentRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  caseId: { type: String },
  vehicle: { type: Schema.Types.ObjectId, ref: 'Vehicle' },
  incidentType: { type: String },
  date: { type: Date },
  location: { type: String },
  status: { type: String },

}, { timestamps: true });

IncidentRecordSchema.index({ tenantId: 1 });

export default mongoose.models.IncidentRecord || mongoose.model<IIncidentRecord>('IncidentRecord', IncidentRecordSchema);
