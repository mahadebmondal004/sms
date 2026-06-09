import mongoose, { Schema, Document } from 'mongoose';

export interface IParticipant extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  tripDestination?: any;
  allocatedStudents?: any;
  staffEscorts?: any;
  requiredConsent?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ParticipantSchema = new Schema<IParticipant>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  tripDestination: { type: String },
  allocatedStudents: { type: Number },
  staffEscorts: { type: String },
  requiredConsent: { type: String },
  status: { type: String },

}, { timestamps: true });

ParticipantSchema.index({ tenantId: 1 });

export default mongoose.models.Participant || mongoose.model<IParticipant>('Participant', ParticipantSchema);
