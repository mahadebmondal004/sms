import mongoose, { Schema, Document } from 'mongoose';

export interface ISpecialClass extends Document {
  tenantId: mongoose.Types.ObjectId;
  branchId?: mongoose.Types.ObjectId;
  code?: any;
  batch?: any;
  subject?: any;
  scheduledDate?: any;
  duration?: any;
  createdAt: Date;
  updatedAt: Date;
}

const SpecialClassSchema = new Schema<ISpecialClass>({
  tenantId: { type: Schema.Types.ObjectId, ref: 'Tenant', required: true, index: true },
  branchId: { type: Schema.Types.ObjectId, ref: 'Branch', index: true },
  code: { type: String },
  batch: { type: Schema.Types.ObjectId, ref: 'Batch' },
  subject: { type: Schema.Types.ObjectId, ref: 'Subject' },
  scheduledDate: { type: Date },
  duration: { type: String },

}, { timestamps: true });

SpecialClassSchema.index({ tenantId: 1 });

export default mongoose.models.SpecialClass || mongoose.model<ISpecialClass>('SpecialClass', SpecialClassSchema);
