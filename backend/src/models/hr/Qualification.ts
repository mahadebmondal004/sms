import mongoose, { Schema, Document } from 'mongoose';

export interface IQualification extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  qualId?: any;
  employee?: any;
  qualification?: any;
  university?: any;
  year?: any;
  createdAt: Date;
  updatedAt: Date;
}

const QualificationSchema = new Schema<IQualification>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  qualId: { type: String },
  employee: { type: Schema.Types.ObjectId, ref: 'Employee' },
  qualification: { type: Schema.Types.ObjectId, ref: 'Qualification' },
  university: { type: String },
  year: { type: String },

}, { timestamps: true });

QualificationSchema.index({ tenantId: 1 });

export default mongoose.models.Qualification || mongoose.model<IQualification>('Qualification', QualificationSchema);
