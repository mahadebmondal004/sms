import mongoose, { Schema, Document } from 'mongoose';

export interface IClassSyllabus extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  syllabusId?: any;
  course?: any;
  subject?: any;
  term?: any;
  unitsCovered?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const ClassSyllabusSchema = new Schema<IClassSyllabus>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  syllabusId: { type: Schema.Types.ObjectId, ref: 'Syllabus' },
  course: { type: Schema.Types.ObjectId, ref: 'Course' },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  term: { type: Schema.Types.ObjectId, ref: 'Term' },
  unitsCovered: { type: String },
  status: { type: String },

}, { timestamps: true });

ClassSyllabusSchema.index({ tenantId: 1 });

export default mongoose.models.ClassSyllabus || mongoose.model<IClassSyllabus>('ClassSyllabus', ClassSyllabusSchema);
