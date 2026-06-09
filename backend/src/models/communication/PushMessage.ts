import mongoose, { Schema, Document } from 'mongoose';

export interface IPushMessage extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  title?: any;
  body?: any;
  target?: any;
  sentOn?: any;
  opened?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const PushMessageSchema = new Schema<IPushMessage>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  title: { type: String },
  body: { type: String },
  target: { type: String },
  sentOn: { type: String },
  opened: { type: String },
  status: { type: String },

}, { timestamps: true });

PushMessageSchema.index({ tenantId: 1 });

export default mongoose.models.PushMessage || mongoose.model<IPushMessage>('PushMessage', PushMessageSchema);
