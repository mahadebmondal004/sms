import { Schema, model, Document, Types } from 'mongoose';

export interface IUser extends Document {
  tenantId: Types.ObjectId;
  email: string;
  password?: string;
  status: 'active' | 'inactive' | 'suspended';
  role: string;
  branches: Types.ObjectId[];
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  email: { type: String, required: true },
  password: { type: String },
  status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
  role: { 
    type: String, 
    required: true,
    enum: [
      'saas_super_admin',
      'tenant_admin',
      'branch_admin',
      'academic_incharge',
      'teacher',
      'accountant',
      'attendance_assistant',
      'library_incharge',
      'transport_incharge',
      'inventory_incharge',
      'receptionist',
      'student',
      'parent',
      'recruiter'
    ]
  },
  branches: [{ type: Schema.Types.ObjectId, ref: 'Branch' }],
  lastLogin: { type: Date }
}, { timestamps: true });

// Ensure unique email inside each tenant domain for SaaS security
UserSchema.index({ tenantId: 1, email: 1 }, { unique: true });

export const User = model<IUser>('User', UserSchema);
