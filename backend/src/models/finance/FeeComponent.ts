import { Schema, model, Document, Types } from 'mongoose';

export interface IFeeComponent extends Document {
  tenantId: Types.ObjectId;
  name: string; // e.g. "Tuition Fee"
  code: string; // e.g. "TUIT"
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}

const FeeComponentSchema = new Schema<IFeeComponent>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  name: { type: String, required: true },
  code: { type: String, required: true },
  description: { type: String }
}, { timestamps: true });

// Ensure unique fee components per school system
FeeComponentSchema.index({ tenantId: 1, code: 1 }, { unique: true });

export const FeeComponent = model<IFeeComponent>('FeeComponent', FeeComponentSchema);
