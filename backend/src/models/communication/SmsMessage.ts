import mongoose, { Schema, Document } from 'mongoose';

export interface ISmsMessage extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  messagePreview?: any;
  target?: any;
  sentOn?: any;
  delivered?: any;
  failed?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const SmsMessageSchema = new Schema<ISmsMessage>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  messagePreview: { type: String },
  target: { type: String },
  sentOn: { type: String },
  delivered: { type: String },
  failed: { type: String },
  status: { type: String },

}, { timestamps: true });

SmsMessageSchema.index({ tenantId: 1 });

export default mongoose.models.SmsMessage || mongoose.model<ISmsMessage>('SmsMessage', SmsMessageSchema);
