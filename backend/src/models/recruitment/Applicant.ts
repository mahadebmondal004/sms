import { Schema, model, Document, Types } from 'mongoose';

export interface IApplicant extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  jobOpeningId: Types.ObjectId; // References JobOpening
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resumeUrl: string;
  experienceYears?: number;
  status: 'applied' | 'shortlisted' | 'interview_scheduled' | 'hired' | 'rejected';
  screeningScore?: number;
  interviews: Array<{
    roundName: string;
    interviewDate: Date;
    comments?: string;
    score?: number;
    interviewerId: Types.ObjectId; // References User
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const ApplicantSchema = new Schema<IApplicant>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  jobOpeningId: { type: Schema.Types.ObjectId, ref: 'JobOpening', required: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  resumeUrl: { type: String, required: true },
  experienceYears: { type: Number },
  status: { 
    type: String, 
    enum: ['applied', 'shortlisted', 'interview_scheduled', 'hired', 'rejected'], 
    default: 'applied' 
  },
  screeningScore: { type: Number },
  interviews: [{
    roundName: { type: String, required: true },
    interviewDate: { type: Date, required: true },
    comments: { type: String },
    score: { type: Number },
    interviewerId: { type: Schema.Types.ObjectId, ref: 'User', required: true }
  }]
}, { timestamps: true });

export const Applicant = model<IApplicant>('Applicant', ApplicantSchema);
