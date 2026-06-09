import { Schema, model, Document, Types } from 'mongoose';

export interface IEnquiry extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  candidateName: string;
  guardianName: string;
  phone: string;
  email?: string;
  courseId: Types.ObjectId;
  counselorId?: Types.ObjectId; // User ID of employee assigned to enquiry
  source: string; // e.g. Online, Referral, Walk-in
  status: 'new' | 'contacted' | 'visited' | 'registered' | 'converted' | 'lost';
  remarks?: string;
  followUps: Array<{
    date: Date;
    response: string;
    nextFollowUpDate?: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const EnquirySchema = new Schema<IEnquiry>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  candidateName: { type: String, required: true },
  guardianName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  courseId: { type: Schema.Types.ObjectId, ref: 'Course', required: true },
  counselorId: { type: Schema.Types.ObjectId, ref: 'User' },
  source: { type: String, default: 'Walk-in' },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'visited', 'registered', 'converted', 'lost'], 
    default: 'new' 
  },
  remarks: { type: String },
  followUps: [{
    date: { type: Date, default: Date.now },
    response: { type: String, required: true },
    nextFollowUpDate: { type: Date }
  }]
}, { timestamps: true });

export const Enquiry = model<IEnquiry>('Enquiry', EnquirySchema);
