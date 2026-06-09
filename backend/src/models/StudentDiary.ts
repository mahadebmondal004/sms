import { Schema, model, Document, Types } from 'mongoose';

export interface IStudentDiary extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  studentId: Types.ObjectId; // References Student
  date: Date;
  entryText: string; // e.g. "Homework completed, demonstrated good participation today."
  subjectId?: Types.ObjectId; // Optional references to specific subject
  loggedBy: Types.ObjectId; // References User (Teacher)
  parentSignature: {
    signed: boolean;
    signedDate?: Date;
    signedBy?: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

const StudentDiarySchema = new Schema<IStudentDiary>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, index: true },
  date: { type: Date, default: Date.now },
  entryText: { type: String, required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject' },
  loggedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  parentSignature: {
    signed: { type: Boolean, default: false },
    signedDate: { type: Date },
    signedBy: { type: String }
  }
}, { timestamps: true });

export const StudentDiary = model<IStudentDiary>('StudentDiary', StudentDiarySchema);
