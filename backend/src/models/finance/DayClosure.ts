import { Schema, model, Document, Types } from 'mongoose';

export interface IDayClosure extends Document {
  tenantId: Types.ObjectId;
  branchId: Types.ObjectId;
  closedDate: Date;
  openingBalance: number;
  totalCredits: number;
  totalDebits: number;
  closingBalance: number;
  differenceAmount: number; // Difference if actual physical count mismatches system count
  remarks?: string;
  cashierId: Types.ObjectId;
  verifiedById?: Types.ObjectId; // Tenant Admin or higher role
  status: 'draft' | 'verified' | 'locked';
  createdAt: Date;
  updatedAt: Date;
}

const DayClosureSchema = new Schema<IDayClosure>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', required: true, index: true },
  closedDate: { type: Date, required: true },
  openingBalance: { type: Number, default: 0 },
  totalCredits: { type: Number, required: true },
  totalDebits: { type: Number, required: true },
  closingBalance: { type: Number, required: true },
  differenceAmount: { type: Number, default: 0 },
  remarks: { type: String },
  cashierId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  verifiedById: { type: Schema.Types.ObjectId, ref: 'User' },
  status: { type: String, enum: ['draft', 'verified', 'locked'], default: 'draft' }
}, { timestamps: true });

export const DayClosure = model<IDayClosure>('DayClosure', DayClosureSchema);
