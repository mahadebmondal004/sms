import { Schema, model, Document, Types } from 'mongoose';

export interface ICourse extends Document {
  tenantId: Types.ObjectId;
  name: string; // e.g. "Grade 10"
  code: string; // e.g. "G10"
  description?: string;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const CourseSchema = new Schema<ICourse>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  description: { type: String },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

// Ensure course codes are unique per school enterprise
CourseSchema.index({ tenantId: 1, code: 1 }, { unique: true });

export const Course = model<ICourse>('Course', CourseSchema);
