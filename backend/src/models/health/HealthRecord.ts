import { Schema, model, Document, Types } from 'mongoose';

export interface IHealthRecord extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  studentId: Types.ObjectId; // References Student
  bloodGroup: string;
  allergies?: string[];
  medicalConditions?: string[];
  regularMedications?: string[];
  emergencyContact: {
    name: string;
    relation: string;
    phone: string;
  };
  checkups: Array<{
    date: Date;
    heightCm?: number;
    weightKg?: number;
    bloodPressure?: string;
    visionLeft?: string;
    visionRight?: string;
    doctorRemarks?: string;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const HealthRecordSchema = new Schema<IHealthRecord>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  studentId: { type: Schema.Types.ObjectId, ref: 'Student', required: true, unique: true },
  bloodGroup: { type: String, required: true },
  allergies: [{ type: String }],
  medicalConditions: [{ type: String }],
  regularMedications: [{ type: String }],
  emergencyContact: {
    name: { type: String, required: true },
    relation: { type: String, required: true },
    phone: { type: String, required: true }
  },
  checkups: [{
    date: { type: Date, default: Date.now },
    heightCm: { type: Number },
    weightKg: { type: Number },
    bloodPressure: { type: String },
    visionLeft: { type: String },
    visionRight: { type: String },
    doctorRemarks: { type: String }
  }]
}, { timestamps: true });

export const HealthRecord = model<IHealthRecord>('HealthRecord', HealthRecordSchema);
