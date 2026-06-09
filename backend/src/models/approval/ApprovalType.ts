import mongoose, { Document, Schema } from 'mongoose';

export interface IApprovalType extends Document {
  name: string;
  module?: string;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ApprovalTypeSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    module: { type: String },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IApprovalType>('ApprovalType', ApprovalTypeSchema);
