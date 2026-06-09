import { Schema, model, Document, Types } from 'mongoose';

export interface IHostel extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  name: string; // e.g. "Pratap Boys Hostel"
  type: 'boys' | 'girls' | 'co_ed';
  rooms: Array<{
    roomNumber: string;
    capacity: number;
    filledSeats: number;
    costPerSession: number;
    allocatedStudents: Types.ObjectId[]; // Student IDs
  }>;
  wardenName: string;
  wardenPhone: string;
  createdAt: Date;
  updatedAt: Date;
}

const HostelSchema = new Schema<IHostel>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['boys', 'girls', 'co_ed'], required: true },
  rooms: [{
    roomNumber: { type: String, required: true },
    capacity: { type: Number, required: true },
    filledSeats: { type: Number, default: 0 },
    costPerSession: { type: Number, required: true },
    allocatedStudents: [{ type: Schema.Types.ObjectId, ref: 'Student' }]
  }],
  wardenName: { type: String, required: true },
  wardenPhone: { type: String, required: true }
}, { timestamps: true });

export const Hostel = model<IHostel>('Hostel', HostelSchema);
