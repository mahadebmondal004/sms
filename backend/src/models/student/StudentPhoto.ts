import mongoose, { Schema, Document } from 'mongoose';

export interface IStudentPhoto extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  studentId?: any;
  studentName?: any;
  batch?: any;
  photoStatus?: any;
  lastUpdated?: any;
  createdAt: Date;
  updatedAt: Date;
}

const StudentPhotoSchema = new Schema<IStudentPhoto>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  studentId: { type: Schema.Types.ObjectId, ref: 'Student' },
  studentName: { type: String },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  photoStatus: { type: String },
  lastUpdated: { type: Date },

}, { timestamps: true });

StudentPhotoSchema.index({ tenantId: 1 });

export default mongoose.models.StudentPhoto || mongoose.model<IStudentPhoto>('StudentPhoto', StudentPhotoSchema);
