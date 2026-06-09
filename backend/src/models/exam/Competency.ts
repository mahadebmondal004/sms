import mongoose, { Schema, Document } from 'mongoose';

export interface ICompetency extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  competencyName?: any;
  subjectArea?: any;
  maxScore?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const CompetencySchema = new Schema<ICompetency>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  competencyName: { type: String },
  subjectArea: { type: String },
  maxScore: { type: String },
  status: { type: String },

}, { timestamps: true });

CompetencySchema.index({ tenantId: 1 });

export default mongoose.models.Competency || mongoose.model<ICompetency>('Competency', CompetencySchema);
