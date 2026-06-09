import mongoose, { Schema, Document } from 'mongoose';

export interface ICertificate extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  certificateType?: any;
  student?: any;
  issuedOn?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const CertificateSchema = new Schema<ICertificate>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  certificateType: { type: String },
  student: { type: Schema.Types.ObjectId, ref: 'Student' },
  issuedOn: { type: String },
  status: { type: String },

}, { timestamps: true });

CertificateSchema.index({ tenantId: 1 });

export default mongoose.models.Certificate || mongoose.model<ICertificate>('Certificate', CertificateSchema);
