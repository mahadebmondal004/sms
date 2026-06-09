import mongoose, { Document, Schema } from 'mongoose';

export interface ISystemActivity extends Document {
  subjectType: string;
  subjectId: mongoose.Types.ObjectId;
  userId?: mongoose.Types.ObjectId;
  description: Record<string, any>;
  properties: Record<string, any>;
  meta: Record<string, any>;
  tenantId?: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const SystemActivitySchema: Schema = new Schema(
  {
    subjectType: { type: String, required: true, index: true },
    subjectId: { type: Schema.Types.ObjectId, required: true, index: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    description: { type: Schema.Types.Mixed, default: {} },
    properties: { type: Schema.Types.Mixed, default: {} },
    meta: { type: Schema.Types.Mixed, default: {} },
    tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', index: true },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<ISystemActivity>('SystemActivity', SystemActivitySchema);
