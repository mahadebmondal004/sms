import mongoose, { Schema, Document } from 'mongoose';

export interface IPeriod extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  periodName?: any;
  year?: any;
  session?: any;
  isDefault?: any;
  createdAt: Date;
  updatedAt: Date;
}

const PeriodSchema = new Schema<IPeriod>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  periodName: { type: String },
  year: { type: String },
  session: { type: Schema.Types.ObjectId, ref: 'Session' },
  isDefault: { type: String },

}, { timestamps: true });

PeriodSchema.index({ tenantId: 1 });

export default mongoose.models.Period || mongoose.model<IPeriod>('Period', PeriodSchema);
