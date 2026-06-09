import mongoose, { Schema, Document } from 'mongoose';

export interface IExperience extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  expId?: any;
  employee?: any;
  organization?: any;
  role?: any;
  duration?: any;
  years?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ExperienceSchema = new Schema<IExperience>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  expId: { type: String },
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  organization: { type: String },
  role: { type: String },
  duration: { type: String },
  years: { type: String },

}, { timestamps: true });

ExperienceSchema.index({ tenantId: 1 });

export default mongoose.models.Experience || mongoose.model<IExperience>('Experience', ExperienceSchema);
