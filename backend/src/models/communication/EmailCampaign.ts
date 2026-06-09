import mongoose, { Schema, Document } from 'mongoose';

export interface IEmailCampaign extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  id?: any;
  subject?: any;
  recipients?: any;
  sentOn?: any;
  delivered?: any;
  opened?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const EmailCampaignSchema = new Schema<IEmailCampaign>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  id: { type: String },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  recipients: { type: String },
  sentOn: { type: String },
  delivered: { type: String },
  opened: { type: String },
  status: { type: String },

}, { timestamps: true });

EmailCampaignSchema.index({ tenantId: 1 });

export default mongoose.models.EmailCampaign || mongoose.model<IEmailCampaign>('EmailCampaign', EmailCampaignSchema);
