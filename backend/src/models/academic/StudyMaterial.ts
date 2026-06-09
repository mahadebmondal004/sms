import mongoose, { Schema, Document } from 'mongoose';

export interface IStudyMaterial extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  materialId?: any;
  title?: any;
  subject?: any;
  type?: any;
  size?: any;
  uploadedBy?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StudyMaterialSchema = new Schema<IStudyMaterial>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  materialId: { type: String },
  title: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  type: { type: String },
  size: { type: String },
  uploadedBy: { type: String },

}, { timestamps: true });

StudyMaterialSchema.index({ tenantId: 1 });

export default mongoose.models.StudyMaterial || mongoose.model<IStudyMaterial>('StudyMaterial', StudyMaterialSchema);
