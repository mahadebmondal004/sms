import mongoose, { Schema, Document } from 'mongoose';

export interface IPayHead extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  payHeadName?: any;
  type?: any;
  calculation?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const PayHeadSchema = new Schema<IPayHead>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  payHeadName: { type: String },
  type: { type: String },
  calculation: { type: String },
  status: { type: String },

}, { timestamps: true });

PayHeadSchema.index({ tenantId: 1 });

export default mongoose.models.PayHead || mongoose.model<IPayHead>('PayHead', PayHeadSchema);
