import { Schema, model, Document, Types } from 'mongoose';

export interface ISecurityLog extends Document {
  tenantId?: Types.ObjectId;
  branchId?: Types.ObjectId;
  ipAddress: string;
  userAgent: string;
  eventType: 'failed_login' | 'unauthorized_access' | 'ip_blacklist_blocked' | 'password_change_forced';
  emailAttempted?: string;
  details?: string;
  timestamp: Date;
  createdAt: Date;
  updatedAt: Date;
}

const SecurityLogSchema = new Schema<ISecurityLog>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  ipAddress: { type: String, required: true, index: true },
  userAgent: { type: String, required: true },
  eventType: { 
    type: String, 
    enum: ['failed_login', 'unauthorized_access', 'ip_blacklist_blocked', 'password_change_forced'], 
    required: true,
    index: true
  },
  emailAttempted: { type: String },
  details: { type: String },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

export const SecurityLog = model<ISecurityLog>('SecurityLog', SecurityLogSchema);
