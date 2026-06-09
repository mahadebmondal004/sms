import { Schema, model, Document, Types } from 'mongoose';

export interface ISubject extends Document {
  tenantId: Types.ObjectId;
  name: string; // e.g. "Mathematics"
  code: string; // e.g. "MTH-10"
  type: 'compulsory' | 'elective';
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const SubjectSchema = new Schema<ISubject>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  type: { type: String, enum: ['compulsory', 'elective'], default: 'compulsory' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

// Ensure unique subject codes per tenant
SubjectSchema.index({ tenantId: 1, code: 1 }, { unique: true });

export const Subject = model<ISubject>('Subject', SubjectSchema);
