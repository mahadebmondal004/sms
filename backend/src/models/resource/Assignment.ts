import { Schema, model, Document, Types } from 'mongoose';

export interface IAssignment extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  title: string;
  description: string;
  courseId: Types.ObjectId;
  batchId: Types.ObjectId;
  subjectId: Types.ObjectId;
  dueDate: Date;
  maxMarks: number;
  uploadedBy: Types.ObjectId; // References User (Teacher)
  submissions: Array<{
    studentId: Types.ObjectId; // References Student
    submissionFileUrl: string;
    submissionDate: Date;
    marksObtained?: number;
    feedback?: string;
    gradedBy?: Types.ObjectId;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const AssignmentSchema = new Schema<IAssignment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  batchId: { type: Schema.Types.ObjectId, ref: 'Batch', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  dueDate: { type: Date, required: true },
  maxMarks: { type: Number, default: 100 },
  uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  submissions: [{
    studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
    submissionFileUrl: { type: String, required: true },
    submissionDate: { type: Date, default: Date.now },
    marksObtained: { type: Number },
    feedback: { type: String },
    gradedBy: { type: Schema.Types.ObjectId, ref: 'User' }
  }]
}, { timestamps: true });

export const Assignment = model<IAssignment>('Assignment', AssignmentSchema);
