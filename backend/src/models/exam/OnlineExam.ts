import { Schema, model, Document, Types } from 'mongoose';

export interface IOnlineExam extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  title: string; // e.g. "Algebra Quiz"
  courseId: Types.ObjectId;
  batchId: Types.ObjectId;
  subjectId: Types.ObjectId;
  questions: Array<{
    questionText: string; // Math equations with markdown
    questionType: 'multiple_choice' | 'short_answer' | 'boolean';
    options?: string[]; // for multiple choice
    correctAnswer: string;
    marksAllocation: number;
  }>;
  durationMinutes: number;
  maxAttempts: number;
  passingScore: number;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const OnlineExamSchema = new Schema<IOnlineExam>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  title: { type: String, required: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  batchId: { type: Schema.Types.ObjectId, ref: 'Batch', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  questions: [{
    questionText: { type: String, required: true },
    questionType: { type: String, enum: ['multiple_choice', 'short_answer', 'boolean'], required: true },
    options: [{ type: String }],
    correctAnswer: { type: String, required: true },
    marksAllocation: { type: Number, default: 1 }
  }],
  durationMinutes: { type: Number, required: true },
  maxAttempts: { type: Number, default: 1 },
  passingScore: { type: Number, required: true },
  isPublished: { type: Boolean, default: false }
}, { timestamps: true });

export const OnlineExam = model<IOnlineExam>('OnlineExam', OnlineExamSchema);
