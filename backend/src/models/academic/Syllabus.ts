import { Schema, model, Document, Types } from 'mongoose';

export interface ISyllabus extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  courseId: Types.ObjectId;
  subjectId: Types.ObjectId;
  units: Array<{
    name: string; // e.g. "Unit 1: Electromagnetism"
    description?: string;
    topics: Array<{
      topicName: string;
      isCompleted: boolean;
      completedDate?: Date;
      remarks?: string;
    }>;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const SyllabusSchema = new Schema<ISyllabus>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  subjectId: { type: Schema.Types.ObjectId, ref: 'Subject', required: true },
  units: [{
    name: { type: String, required: true },
    description: { type: String },
    topics: [{
      topicName: { type: String, required: true },
      isCompleted: { type: Boolean, default: false },
      completedDate: { type: Date },
      remarks: { type: String }
    }]
  }]
}, { timestamps: true });

// Ensure unique syllabus per course/subject in branch
SyllabusSchema.index({ tenantId: 1, branchId: 1, courseId: 1, subjectId: 1 }, { unique: true });

export const Syllabus = model<ISyllabus>('Syllabus', SyllabusSchema);
