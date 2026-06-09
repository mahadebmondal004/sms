import mongoose, { Schema, Document } from 'mongoose';

export interface ITransportFee extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  route?: any;
  zone?: any;
  monthlyFee?: any;
  annualFee?: any;
  students?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TransportFeeSchema = new Schema<ITransportFee>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  route: { type: Schema.Types.ObjectId, ref: 'TransportRoute' },
  zone: { type: String },
  monthlyFee: { type: Number },
  annualFee: { type: Number },
  students: { type: Number },

}, { timestamps: true });

TransportFeeSchema.index({ tenantId: 1 });

export default mongoose.models.TransportFee || mongoose.model<ITransportFee>('TransportFee', TransportFeeSchema);
