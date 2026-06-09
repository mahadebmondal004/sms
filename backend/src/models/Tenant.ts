import { Schema, model, Document } from 'mongoose';

export interface ITenant extends Document {
  name: string;
  slug: string;
  status: 'active' | 'suspended' | 'trial';
  plan: 'basic' | 'premium' | 'enterprise';
  branding?: {
    logo?: string;
    primaryColor?: string;
    secondaryColor?: string;
  };
  subscriptionExpiresAt: Date;
  customFieldsConfig: {
    student: Array<{
      label: string;
      fieldType: 'text' | 'number' | 'date' | 'dropdown';
      options?: string[];
      required: boolean;
    }>;
    employee: Array<{
      label: string;
      fieldType: 'text' | 'number' | 'date' | 'dropdown';
      options?: string[];
      required: boolean;
    }>;
  };
  createdAt: Date;
  updatedAt: Date;
}

const TenantSchema = new Schema<ITenant>({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  status: { type: String, enum: ['active', 'suspended', 'trial'], default: 'trial' },
  plan: { type: String, enum: ['basic', 'premium', 'enterprise'], default: 'basic' },
  branding: {
    logo: { type: String },
    primaryColor: { type: String },
    secondaryColor: { type: String }
  },
  subscriptionExpiresAt: { type: Date, required: true },
  customFieldsConfig: {
    student: [{
      label: { type: String, required: true },
      fieldType: { type: String, enum: ['text', 'number', 'date', 'dropdown'], required: true },
      options: [{ type: String }],
      required: { type: Boolean, default: false }
    }],
    employee: [{
      label: { type: String, required: true },
      fieldType: { type: String, enum: ['text', 'number', 'date', 'dropdown'], required: true },
      options: [{ type: String }],
      required: { type: Boolean, default: false }
    }]
  }
}, { timestamps: true });

export const Tenant = model<ITenant>('Tenant', TenantSchema);
