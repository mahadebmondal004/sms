import { Schema, model, Document, Types } from 'mongoose';

export interface IBatch extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  courseId: Types.ObjectId;
  name: string; // e.g. "Section A"
  code: string; // e.g. "G10-A"
  maxCapacity: number;
  mentorId?: Types.ObjectId; // Batch teacher mentor
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const BatchSchema = new Schema<IBatch>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  maxCapacity: { type: Number, default: 40 },
  mentorId: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

// Ensure batch codes are unique within a branch
BatchSchema.index({ tenantId: 1, branchId: 1, code: 1 }, { unique: true });

export const Batch = model<IBatch>('Batch', BatchSchema);
