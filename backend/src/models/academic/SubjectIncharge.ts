import mongoose, { Schema, Document } from 'mongoose';

export interface ISubjectIncharge extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  subject?: any;
  teacher?: any;
  batch?: any;
  year?: any;
  createdAt: Date;
  updatedAt: Date;
}

const SubjectInchargeSchema = new Schema<ISubjectIncharge>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  teacher: { type: Schema.Types.ObjectId, ref: 'User' },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  year: { type: String },

}, { timestamps: true });

SubjectInchargeSchema.index({ tenantId: 1 });

export default mongoose.models.SubjectIncharge || mongoose.model<ISubjectIncharge>('SubjectIncharge', SubjectInchargeSchema);
