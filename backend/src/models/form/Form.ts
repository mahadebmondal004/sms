import mongoose, { Document, Schema } from 'mongoose';

export interface IForm extends Document {
  name: string;
  summary: string;
  description?: string;
  dueDate: Date;
  studentAudienceType: 'everyone' | 'division_wise' | 'course_wise' | 'batch_wise';
  employeeAudienceType: 'everyone' | 'department_wise' | 'designation_wise';
  studentAudiences: mongoose.Types.ObjectId[];
  employeeAudiences: mongoose.Types.ObjectId[];
  fields: any[]; // JSON array of form fields definition
  tenantId: mongoose.Types.ObjectId;
  branchId: mongoose.Types.ObjectId;
}

const FormSchema: Schema = new Schema({
  name: { type: String, required: true },
  summary: { type: String, required: true },
  description: { type: String },
  dueDate: { type: Date, required: true },
  studentAudienceType: { type: String, enum: ['everyone', 'division_wise', 'course_wise', 'batch_wise'], default: 'everyone' },
  employeeAudienceType: { type: String, enum: ['everyone', 'department_wise', 'designation_wise'], default: 'everyone' },
  studentAudiences: [{ type: Schema.Types.ObjectId }],
  employeeAudiences: [{ type: Schema.Types.ObjectId }],
  fields: { type: [Schema.Types.Mixed], default: [] },
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true },
  branchId: { type: Schema.Types.ObjectId, required: true }
}, {
  timestamps: true,
  strict: false 
});

export const Form = mongoose.models.Form || mongoose.model<IForm>('Form', FormSchema);
export default Form;
