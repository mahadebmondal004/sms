import mongoose, { Schema, Document } from 'mongoose';

export interface ILessonPlan extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  planId?: any;
  topic?: any;
  subject?: any;
  teacher?: any;
  batch?: any;
  date?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const LessonPlanSchema = new Schema<ILessonPlan>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  planId: { type: String },
  topic: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  teacher: { type: Schema.Types.ObjectId, ref: 'User' },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  date: { type: Date },
  status: { type: String },

}, { timestamps: true });

LessonPlanSchema.index({ tenantId: 1 });

export default mongoose.models.LessonPlan || mongoose.model<ILessonPlan>('LessonPlan', LessonPlanSchema);
