import { Schema, model, Document, Types } from 'mongoose';

export interface ITicket extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  ticketNumber: string; // e.g. TKT-9821
  subject: string;
  category: string; // e.g. IT Support, HR Query, Accounts
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'assigned' | 'resolved' | 'closed';
  requesterId: Types.ObjectId; // References User
  assignedTo?: Types.ObjectId; // References User
  description: string;
  replies: Array<{
    senderId: Types.ObjectId;
    message: string;
    timestamp: Date;
  }>;
  createdAt: Date;
  updatedAt: Date;
}

const TicketSchema = new Schema<ITicket>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  ticketNumber: { type: String, required: true },
  subject: { type: String, required: true },
  category: { type: String, required: true },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  status: { type: String, enum: ['open', 'assigned', 'resolved', 'closed'], default: 'open' },
  requesterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  description: { type: String, required: true },
  replies: [{
    senderId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

// Ensure unique ticket number per branch
TicketSchema.index({ tenantId: 1, branchId: 1, ticketNumber: 1 }, { unique: true });

export const Ticket = model<ITicket>('Ticket', TicketSchema);
