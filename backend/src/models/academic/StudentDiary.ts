import mongoose, { Schema, Document } from 'mongoose';

export interface IStudentDiary extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const StudentDiarySchema = new Schema<IStudentDiary>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true }
}, { timestamps: true, strict: false });

StudentDiarySchema.index({ tenantId: 1 });

export default mongoose.models.StudentDiary || mongoose.model<IStudentDiary>('StudentDiary', StudentDiarySchema);
