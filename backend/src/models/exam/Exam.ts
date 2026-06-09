import { Schema, model, Document, Types } from 'mongoose';

export interface IExam extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  name: string; // e.g. "Term 1 Finals"
  termId: string; // e.g. "Term 1"
  status: 'draft' | 'scheduled' | 'evaluating' | 'completed' | 'locked';
  startDate: Date;
  endDate: Date;
  lockMarksAfterHours: number; // e.g. 72 hours auto-lock rule
  createdAt: Date;
  updatedAt: Date;
}

const ExamSchema = new Schema<IExam>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  name: { type: String, required: true },
  termId: { type: String, required: true },
  status: { type: String, enum: ['draft', 'scheduled', 'evaluating', 'completed', 'locked'], default: 'draft' },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  lockMarksAfterHours: { type: Number, default: 72 }
}, { timestamps: true });

export const Exam = model<IExam>('Exam', ExamSchema);
