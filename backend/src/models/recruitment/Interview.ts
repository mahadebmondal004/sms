import mongoose, { Schema, Document } from 'mongoose';

export interface IInterview extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  candidateName?: any;
  roundName?: any;
  scheduledAt?: any;
  interviewer?: any;
  createdAt: Date;
  updatedAt: Date;
}

const InterviewSchema = new Schema<IInterview>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  candidateName: { type: Date },
  roundName: { type: String },
  scheduledAt: { type: String },
  interviewer: { type: String },

}, { timestamps: true });

InterviewSchema.index({ tenantId: 1 });

export default mongoose.models.Interview || mongoose.model<IInterview>('Interview', InterviewSchema);
