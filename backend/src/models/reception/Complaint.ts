import { Schema, model, Document, Types } from 'mongoose';

export interface IComplaint extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  complaintNumber: string;
  complainantName: string;
  phone: string;
  source: string; // e.g. Email, Phone, In Person
  severity: 'low' | 'medium' | 'high';
  category: string; // Academic, Transport, Hostel, Accounts
  description: string;
  assignedTo?: Types.ObjectId; // Staff member assigned to solve
  status: 'registered' | 'assigned' | 'investigating' | 'resolved' | 'closed';
  actionLogs: Array<{
    date: Date;
    actionTaken: string;
    loggedBy: Types.ObjectId;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const ComplaintSchema = new Schema<IComplaint>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  complaintNumber: { type: String, required: true },
  complainantName: { type: String, required: true },
  phone: { type: String, required: true },
  source: { type: String, default: 'In Person' },
  severity: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  category: { type: String, required: true },
  description: { type: String, required: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { 
    type: String, 
    enum: ['registered', 'assigned', 'investigating', 'resolved', 'closed'], 
    default: 'registered' 
  },
  actionLogs: [{
    date: { type: Date, default: Date.now },
    actionTaken: { type: String, required: true },
    loggedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
  }]
}, { timestamps: true });

// Ensure unique complaints number per branch
ComplaintSchema.index({ tenantId: 1, branchId: 1, complaintNumber: 1 }, { unique: true });

export const Complaint = model<IComplaint>('Complaint', ComplaintSchema);
