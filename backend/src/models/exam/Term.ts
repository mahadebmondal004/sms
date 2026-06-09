import mongoose, { Schema, Document } from 'mongoose';

export interface ITerm extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  termName?: any;
  period?: any;
  examCount?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TermSchema = new Schema<ITerm>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  termName: { type: String },
  period: { type: Schema.Types.ObjectId, ref: 'Period' },
  examCount: { type: String },
  status: { type: String },

}, { timestamps: true });

TermSchema.index({ tenantId: 1 });

export default mongoose.models.Term || mongoose.model<ITerm>('Term', TermSchema);
