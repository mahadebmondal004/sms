import { Schema, model, Document, Types } from 'mongoose';

export interface ISession extends Document {
  tenantId: Types.ObjectId;
  name: string; // e.g. "2026-2027"
  startDate: Date;
  endDate: Date;
  isDefault: boolean;
  status: 'active' | 'archived';
  createdAt: Date;
  updatedAt: Date;
}

const SessionSchema = new Schema<ISession>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isDefault: { type: Boolean, default: false },
  status: { type: String, enum: ['active', 'archived'], default: 'active' }
}, { timestamps: true });

// Ensure session names are unique per school enterprise
SessionSchema.index({ tenantId: 1, name: 1 }, { unique: true });

export const Session = model<ISession>('Session', SessionSchema);
