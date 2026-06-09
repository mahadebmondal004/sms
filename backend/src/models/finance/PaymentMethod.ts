import mongoose, { Schema, Document } from 'mongoose';

export interface IPaymentMethod extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  methodName?: any;
  type?: any;
  gateway?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const PaymentMethodSchema = new Schema<IPaymentMethod>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  methodName: { type: String },
  type: { type: String },
  gateway: { type: String },
  status: { type: String },

}, { timestamps: true });

PaymentMethodSchema.index({ tenantId: 1 });

export default mongoose.models.PaymentMethod || mongoose.model<IPaymentMethod>('PaymentMethod', PaymentMethodSchema);
