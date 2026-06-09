import { Schema, model, Document, Types } from 'mongoose';

export interface IBranch extends Document {
  tenantId: Types.ObjectId;
  name: string;
  code: string;
  address?: {
    street?: string;
    city?: string;
    state?: string;
    zip?: string;
    country?: string;
  };
  timezone: string;
  currency: string;
  settings: {
    smsEnabled: boolean;
    whatsappEnabled: boolean;
    emailVerificationRequired: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const BranchSchema = new Schema<IBranch>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  address: {
    street: { type: String },
    city: { type: String },
    state: { type: String },
    zip: { type: String },
    country: { type: String }
  },
  timezone: { type: String, default: 'UTC' },
  currency: { type: String, default: 'USD' },
  settings: {
    smsEnabled: { type: Boolean, default: false },
    whatsappEnabled: { type: Boolean, default: false },
    emailVerificationRequired: { type: Boolean, default: true }
  }
}, { timestamps: true });

// Ensure unique branch code within a single tenant (school enterprise)
BranchSchema.index({ tenantId: 1, code: 1 }, { unique: true });

export const Branch = model<IBranch>('Branch', BranchSchema);
