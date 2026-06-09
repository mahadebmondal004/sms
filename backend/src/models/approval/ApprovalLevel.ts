import mongoose, { Document, Schema } from 'mongoose';

export interface IApprovalLevel extends Document {
  typeId: mongoose.Types.ObjectId;
  name: string;
  position: number;
  approverType: string;
  approverId: mongoose.Types.ObjectId;
  meta: Record<string, any>;
  tenantId: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const ApprovalLevelSchema: Schema = new Schema(
  {
    typeId: { type: Schema.Types.ObjectId, ref: 'ApprovalType', required: true },
    name: { type: String, required: true },
    position: { type: Number, default: 0 },
    approverType: { type: String }, // e.g. Role, User
    approverId: { type: Schema.Types.ObjectId },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IApprovalLevel>('ApprovalLevel', ApprovalLevelSchema);
