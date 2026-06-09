import { Schema, model, Document, Types } from 'mongoose';

export interface IEmployee extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  employeeCode: string;
  userId?: Types.ObjectId;
  firstName: string;
  lastName: string;
  designation: string; // e.g. Senior Educator, Admin Clerk
  department: string; // e.g. Academic, Accounts, Sports
  dateOfJoining: Date;
  qualification: Array<{
    degree: string;
    institution: string;
    passingYear: number;
  }>;
  experience: Array<{
    organization: string;
    designation: string;
    durationYears: number;
  }>;
  epfNumber?: string;
  panNumber?: string;
  bankDetails?: {
    bankName?: string;
    accountNumber?: string;
    ifscCode?: string;
  };
  customFieldsData?: Map<string, any>;
  status: 'active' | 'suspended' | 'resigned';
  createdAt: Date;
  updatedAt: Date;
}

const EmployeeSchema = new Schema<IEmployee>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  employeeCode: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User' },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  designation: { type: String, required: true },
  department: { type: String, required: true },
  dateOfJoining: { type: Date, required: true },
  qualification: [{
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    passingYear: { type: Number, required: true }
  }],
  experience: [{
    organization: { type: String, required: true },
    designation: { type: String, required: true },
    durationYears: { type: Number, required: true }
  }],
  epfNumber: { type: String },
  panNumber: { type: String },
  bankDetails: {
    bankName: { type: String },
    accountNumber: { type: String },
    ifscCode: { type: String }
  },
  customFieldsData: { type: Map, of: Schema.Types.Mixed },
  status: { type: String, enum: ['active', 'suspended', 'resigned'], default: 'active' }
}, { timestamps: true });

// Ensure unique employee code per branch
EmployeeSchema.index({ tenantId: 1, branchId: 1, employeeCode: 1 }, { unique: true });

export const Employee = model<IEmployee>('Employee', EmployeeSchema);
