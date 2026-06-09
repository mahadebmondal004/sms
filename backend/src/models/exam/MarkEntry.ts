import mongoose, { Schema, Document } from 'mongoose';

export interface IMarkEntry extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  schedule?: any;
  subject?: any;
  batch?: any;
  enteredBy?: any;
  entries?: any;
  status?: any;
  createdAt: Date;
  updatedAt: Date;
}

const MarkEntrySchema = new Schema<IMarkEntry>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  schedule: { type: Schema.Types.ObjectId, ref: 'Schedule' },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  enteredBy: { type: String },
  entries: { type: String },
  status: { type: String },

}, { timestamps: true });

MarkEntrySchema.index({ tenantId: 1 });

export default mongoose.models.MarkEntry || mongoose.model<IMarkEntry>('MarkEntry', MarkEntrySchema);
