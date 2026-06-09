import mongoose, { Schema, Document } from 'mongoose';

export interface IAssessment extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  assessmentName?: any;
  type?: any;
  maxMarks?: any;
  weightage?: any;
  createdAt: Date;
  updatedAt: Date;
}

const AssessmentSchema = new Schema<IAssessment>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  assessmentName: { type: String },
  type: { type: String },
  maxMarks: { type: String },
  weightage: { type: String },

}, { timestamps: true });

AssessmentSchema.index({ tenantId: 1 });

export default mongoose.models.Assessment || mongoose.model<IAssessment>('Assessment', AssessmentSchema);
