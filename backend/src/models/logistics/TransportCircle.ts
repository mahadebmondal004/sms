import mongoose, { Schema, Document } from 'mongoose';

export interface ITransportCircle extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  zoneName?: any;
  routes?: any;
  totalStudents?: any;
  feeRange?: any;
  createdAt: Date;
  updatedAt: Date;
}

const TransportCircleSchema = new Schema<ITransportCircle>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  zoneName: { type: String },
  routes: { type: String },
  totalStudents: { type: Number },
  feeRange: { type: Number },

}, { timestamps: true });

TransportCircleSchema.index({ tenantId: 1 });

export default mongoose.models.TransportCircle || mongoose.model<ITransportCircle>('TransportCircle', TransportCircleSchema);
