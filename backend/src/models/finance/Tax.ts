import mongoose, { Schema, Document } from 'mongoose';

export interface ITax extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  taxName?: any;
  rate?: any;
  applicableOn?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TaxSchema = new Schema<ITax>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  taxName: { type: String },
  rate: { type: String },
  applicableOn: { type: String },
  status: { type: String },

}, { timestamps: true });

TaxSchema.index({ tenantId: 1 });

export default mongoose.models.Tax || mongoose.model<ITax>('Tax', TaxSchema);
