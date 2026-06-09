import mongoose, { Schema, Document } from 'mongoose';

export interface IRegistration extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  regId?: any;
  studentName?: any;
  grade?: any;
  stage?: any;
  date?: any;
  createdAt: Date;
  updatedAt: Date;
}

const RegistrationSchema = new Schema<IRegistration>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  regId: { type: String },
  studentName: { type: String },
  grade: { type: Schema.Types.ObjectId, ref: 'Grade' },
  stage: { type: String },
  date: { type: Date },

}, { timestamps: true });

RegistrationSchema.index({ tenantId: 1 });

export default mongoose.models.Registration || mongoose.model<IRegistration>('Registration', RegistrationSchema);
