import { Schema, model, Document, Types } from 'mongoose';

export interface IVisitorLog extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  visitorName: string;
  phone: string;
  purpose: string;
  toMeetId?: Types.ObjectId; // Staff member hosting the visitor
  toMeetName?: string;
  checkIn: Date;
  checkOut?: Date;
  gatePassNumber: string;
  deviceDetails?: string; // Laptop, camera serials logged
  remarks?: string;
  createdAt: Date;
  updatedAt: Date;
}

const VisitorLogSchema = new Schema<IVisitorLog>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  visitorName: { type: String, required: true },
  phone: { type: String, required: true },
  purpose: { type: String, required: true },
  toMeetId: { type: Schema.Types.ObjectId, ref: 'User' },
  toMeetName: { type: String },
  checkIn: { type: Date, default: Date.now },
  checkOut: { type: Date },
  gatePassNumber: { type: String, required: true },
  deviceDetails: { type: String },
  remarks: { type: String }
}, { timestamps: true });

export const VisitorLog = model<IVisitorLog>('VisitorLog', VisitorLogSchema);
