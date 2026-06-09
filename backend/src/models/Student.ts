import { Schema, model, Document, Types } from 'mongoose';

export interface IStudent extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  admissionNumber: string;
  userId?: Types.ObjectId;
  firstName: string;
  lastName: string;
  dateOfBirth: Date;
  gender: 'male' | 'female' | 'other';
  courseId: string;
  batchId: string;
  guardian: {
    name: string;
    relation: string;
    phone: string;
    email?: string;
    address?: string;
  };
  siblings: Types.ObjectId[];
  mentorId?: Types.ObjectId;
  customFieldsData?: Map<string, any>;
  status: 'provisional' | 'active' | 'suspended' | 'alumni';
  createdAt: Date;
  updatedAt: Date;
}

const StudentSchema = new Schema<IStudent>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  admissionNumber: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['male', 'female', 'other'], required: true },
  courseId: { type: String, required: true },
  batchId: { type: String, required: true },
  guardian: {
    name: { type: String, required: true },
    relation: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    address: { type: String }
  },
  siblings: [{ type: Schema.Types.ObjectId, ref: 'Student' }],
  mentorId: { type: Schema.Types.ObjectId, ref: 'User' },
  customFieldsData: { type: Map, of: Schema.Types.Mixed },
  status: { type: String, enum: ['provisional', 'active', 'suspended', 'alumni'], default: 'provisional' }
}, { timestamps: true });

// Ensure unique admission number per branch
StudentSchema.index({ tenantId: 1, branchId: 1, admissionNumber: 1 }, { unique: true });

export const Student = model<IStudent>('Student', StudentSchema);
