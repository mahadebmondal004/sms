import mongoose, { Schema, Document } from 'mongoose';

export interface IWhatsappMessage extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  template?: any;
  target?: any;
  sentOn?: any;
  delivered?: any;
  read?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const WhatsappMessageSchema = new Schema<IWhatsappMessage>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  template: { type: Schema.Types.ObjectId, ref: 'Template' },
  target: { type: String },
  sentOn: { type: String },
  delivered: { type: String },
  read: { type: String },
  status: { type: String },

}, { timestamps: true });

WhatsappMessageSchema.index({ tenantId: 1 });

export default mongoose.models.WhatsappMessage || mongoose.model<IWhatsappMessage>('WhatsappMessage', WhatsappMessageSchema);
