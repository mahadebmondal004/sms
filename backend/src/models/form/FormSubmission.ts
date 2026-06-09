import mongoose, { Document, Schema } from 'mongoose';

export interface IFormSubmission extends Document {
  formId: mongoose.Types.ObjectId;
  userId: mongoose.Types.ObjectId;
  data: any; // Dynamic key-value pairs submitted by the user
  status: 'submitted' | 'draft';
  tenantId: mongoose.Types.ObjectId;
  branchId: mongoose.Types.ObjectId;
}

const FormSubmissionSchema: Schema = new Schema({
  formId: { type: Schema.Types.ObjectId, ref: 'Form', required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  data: { type: Schema.Types.Mixed, default: {} },
  status: { type: String, enum: ['submitted', 'draft'], default: 'submitted' },
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true },
  branchId: { type: Schema.Types.ObjectId, required: true }
}, {
  timestamps: true,
  strict: false 
});

export const FormSubmission = mongoose.models.FormSubmission || mongoose.model<IFormSubmission>('FormSubmission', FormSubmissionSchema);
export default FormSubmission;
