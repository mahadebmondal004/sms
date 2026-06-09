import mongoose, { Document, Schema } from 'mongoose';

export interface IApprovalRequest extends Document {
  typeId: mongoose.Types.ObjectId;
  requesterId: mongoose.Types.ObjectId;
  requestableType: string;
  requestableId: mongoose.Types.ObjectId;
  status: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ApprovalRequestSchema: Schema = new Schema(
  {
    typeId: { type: Schema.Types.ObjectId, ref: 'ApprovalType', required: true },
    requesterId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    requestableType: { type: String, required: true },
    requestableId: { type: Schema.Types.ObjectId, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IApprovalRequest>('ApprovalRequest', ApprovalRequestSchema);
