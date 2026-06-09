import { Schema, model, Document, Types } from 'mongoose';

export interface ILearningMaterial extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  title: string;
  description?: string;
  courseId: Types.ObjectId;
  batchId?: Types.ObjectId; // Optional for class-wide or batch-specific materials
  subjectId: Types.ObjectId;
  fileUrl: string;
  fileType: string; // PDF, Video, Link, PPT
  uploadedBy: Types.ObjectId; // References User (Teacher)
  viewLogs: Array<{
    userId: Types.ObjectId; // References User (Student/Parent)
    viewedAt: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const LearningMaterialSchema = new Schema<ILearningMaterial>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  title: { type: String, required: true },
  description: { type: String },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  batchId: { type: Schema.Types.ObjectId, ref: 'Batch' },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  fileUrl: { type: String, required: true },
  fileType: { type: String, required: true },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  viewLogs: [{
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    viewedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export const LearningMaterial = model<ILearningMaterial>('LearningMaterial', LearningMaterialSchema);
