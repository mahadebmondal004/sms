import { Schema, model, Document, Types } from 'mongoose';

export interface IJobOpening extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  title: string; // e.g. "PGT Physics Teacher"
  department: string;
  designation: string;
  numberOfVacancies: number;
  requirements: string[];
  description: string;
  salaryRange?: string;
  status: 'active' | 'closed' | 'draft';
  createdAt: Date;
  updatedAt: Date;
}

const JobOpeningSchema = new Schema<IJobOpening>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  title: { type: String, required: true },
  department: { type: String, required: true },
  designation: { type: String, required: true },
  numberOfVacancies: { type: Number, default: 1 },
  requirements: [{ type: String }],
  description: { type: String, required: true },
  salaryRange: { type: String },
  status: { type: String, enum: ['active', 'closed', 'draft'], default: 'active' }
}, { timestamps: true });

export const JobOpening = model<IJobOpening>('JobOpening', JobOpeningSchema);
